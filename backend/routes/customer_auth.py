
import re
import hashlib
import secrets
import smtplib

from datetime import datetime, timedelta, timezone
from email.message import EmailMessage

from flask import Blueprint, request, jsonify, current_app

from flask_jwt_extended import (
    create_access_token,
    jwt_required,
    get_jwt_identity
)

from sqlalchemy import or_
from sqlalchemy.exc import IntegrityError

from extensions import db
from models.customer import Customer
from models.password_reset import PasswordResetToken


customer_auth_bp = Blueprint(
    "customer_auth",
    __name__,
    url_prefix="/api/customer"
)


# =====================================================
# COMMON VALIDATION FUNCTIONS
# =====================================================

def normalize_email(email):
    return email.strip().lower()


def validate_mobile(mobile_number):
    return re.fullmatch(r"[6-9]\d{9}", mobile_number) is not None


def validate_password(password):

    return (
        isinstance(password, str)
        and len(password) >= 8
        and re.search(r"[A-Z]", password)
        and re.search(r"[a-z]", password)
        and re.search(r"\d", password)
    )


# =====================================================
# SEND PASSWORD RESET EMAIL
# =====================================================

def send_password_reset_email(email, reset_link):

    smtp_host = current_app.config.get("SMTP_HOST")
    smtp_port = current_app.config.get("SMTP_PORT")
    smtp_user = current_app.config.get("SMTP_USER")
    smtp_password = current_app.config.get("SMTP_PASSWORD")
    mail_from = current_app.config.get("MAIL_FROM")
    use_tls = current_app.config.get("SMTP_USE_TLS")

    if not all([
        smtp_host,
        smtp_port,
        smtp_user,
        smtp_password,
        mail_from
    ]):
        raise RuntimeError("SMTP configuration is incomplete")

    message = EmailMessage()

    message["Subject"] = "GVR Solar - Password Reset"
    message["From"] = mail_from
    message["To"] = email

    message.set_content(
        f"""
Hello,

We received a request to reset your GVR Solar account password.

Click the link below to reset your password:

{reset_link}

This password reset link expires in 30 minutes
and can only be used once.

If you did not request this password reset,
please ignore this email.

Regards,
GVR Solar Team
"""
    )

    with smtplib.SMTP(
        smtp_host,
        smtp_port,
        timeout=15
    ) as server:

        if use_tls:
            server.starttls()

        server.login(
            smtp_user,
            smtp_password
        )

        server.send_message(message)


# =====================================================
# CUSTOMER REGISTRATION
# =====================================================

@customer_auth_bp.route("/register", methods=["POST"])
def register_customer():

    data = request.get_json(silent=True) or {}

    full_name = data.get("full_name", "").strip()
    email = data.get("email", "").strip()
    mobile_number = data.get("mobile_number", "").strip()
    password = data.get("password", "")

    if not full_name or not email or not mobile_number or not password:
        return jsonify({
            "success": False,
            "message": "All fields are required"
        }), 400

    email = normalize_email(email)

    if not re.fullmatch(r"[^@\s]+@[^@\s]+\.[^@\s]+", email):
        return jsonify({
            "success": False,
            "message": "Invalid email address"
        }), 400

    if not validate_mobile(mobile_number):
        return jsonify({
            "success": False,
            "message": "Enter a valid 10-digit Indian mobile number"
        }), 400

    if not validate_password(password):
        return jsonify({
            "success": False,
            "message": "Password must contain at least 8 characters, one uppercase letter, one lowercase letter, and one number"
        }), 400

    existing_customer = Customer.query.filter(
        or_(
            Customer.email == email,
            Customer.mobile_number == mobile_number
        )
    ).first()

    if existing_customer:
        return jsonify({
            "success": False,
            "message": "Email or mobile number already registered"
        }), 409

    customer = Customer(
        full_name=full_name,
        email=email,
        mobile_number=mobile_number
    )

    customer.set_password(password)

    try:

        db.session.add(customer)
        db.session.commit()

    except IntegrityError:

        db.session.rollback()

        return jsonify({
            "success": False,
            "message": "Email or mobile number already registered"
        }), 409

    return jsonify({
        "success": True,
        "message": "Customer registered successfully",
        "customer": customer.to_dict()
    }), 201


# =====================================================
# CUSTOMER LOGIN
# =====================================================

@customer_auth_bp.route("/login", methods=["POST"])
def login_customer():

    data = request.get_json(silent=True) or {}

    login_identifier = data.get("email_or_mobile", "").strip()
    password = data.get("password", "")

    if not login_identifier or not password:
        return jsonify({
            "success": False,
            "message": "Email/mobile number and password are required"
        }), 400

    if "@" in login_identifier:
        login_identifier = normalize_email(login_identifier)

    customer = Customer.query.filter(
        or_(
            Customer.email == login_identifier,
            Customer.mobile_number == login_identifier
        )
    ).first()

    if not customer or not customer.check_password(password):
        return jsonify({
            "success": False,
            "message": "Invalid email/mobile number or password"
        }), 401

    if not customer.is_active:
        return jsonify({
            "success": False,
            "message": "Your account is inactive"
        }), 403

    access_token = create_access_token(
        identity=str(customer.id)
    )

    return jsonify({
        "success": True,
        "message": "Login successful",
        "access_token": access_token,
        "customer": customer.to_dict()
    }), 200


# =====================================================
# CUSTOMER PROFILE
# =====================================================

@customer_auth_bp.route("/profile", methods=["GET"])
@jwt_required()
def get_customer_profile():

    customer_id = get_jwt_identity()

    customer = db.session.get(
        Customer,
        int(customer_id)
    )

    if not customer:
        return jsonify({
            "success": False,
            "message": "Customer not found"
        }), 404

    return jsonify({
        "success": True,
        "customer": customer.to_dict()
    }), 200


# =====================================================
# UPDATE CUSTOMER PROFILE
# =====================================================

@customer_auth_bp.route("/profile", methods=["PUT"])
@jwt_required()
def update_customer_profile():

    customer_id = get_jwt_identity()

    customer = db.session.get(
        Customer,
        int(customer_id)
    )

    if not customer:
        return jsonify({
            "success": False,
            "message": "Customer not found"
        }), 404

    data = request.get_json(silent=True) or {}

    full_name = data.get("full_name")

    if full_name is not None:

        if not isinstance(full_name, str):
            return jsonify({
                "success": False,
                "message": "Invalid full name"
            }), 400

        full_name = full_name.strip()

        if not full_name:
            return jsonify({
                "success": False,
                "message": "Full name cannot be empty"
            }), 400

        customer.full_name = full_name

    try:

        db.session.commit()

    except IntegrityError:

        db.session.rollback()

        return jsonify({
            "success": False,
            "message": "Unable to update profile"
        }), 400

    return jsonify({
        "success": True,
        "message": "Profile updated successfully",
        "customer": customer.to_dict()
    }), 200


# =====================================================
# CUSTOMER FORGOT PASSWORD
# =====================================================

@customer_auth_bp.route("/forgot-password", methods=["POST"])
def forgot_password():

    data = request.get_json(silent=True) or {}

    email = data.get("email", "")

    if not isinstance(email, str):
        return jsonify({
            "success": False,
            "message": "Invalid email address"
        }), 400

    email = normalize_email(email)

    if not re.fullmatch(r"[^@\s]+@[^@\s]+\.[^@\s]+", email):
        return jsonify({
            "success": False,
            "message": "Enter a valid email address"
        }), 400

    generic_response = {
        "success": True,
        "message": "If an account exists with this email, a password reset link will be sent."
    }

    customer = Customer.query.filter_by(
        email=email
    ).first()

    if not customer or not customer.is_active:
        return jsonify(generic_response), 200

    try:

        now = datetime.now(timezone.utc)

        # Invalidate previous unused reset tokens

        PasswordResetToken.query.filter(
            PasswordResetToken.customer_id == customer.id,
            PasswordResetToken.used_at.is_(None)
        ).update(
            {
                "used_at": now
            },
            synchronize_session=False
        )

        # Generate a secure random token

        reset_token = secrets.token_urlsafe(32)

        token_hash = hashlib.sha256(
            reset_token.encode("utf-8")
        ).hexdigest()

        reset_record = PasswordResetToken(
            customer_id=customer.id,
            token_hash=token_hash,
            expires_at=now + timedelta(minutes=30)
        )

        db.session.add(reset_record)

        # Flush to prepare the database transaction

        db.session.flush()

        # Generate frontend reset link

        frontend_url = current_app.config.get(
            "FRONTEND_URL"
        ).rstrip("/")

        reset_link = (
            f"{frontend_url}/customer/reset-password"
            f"?token={reset_token}"
        )

        # Send email before committing the new token

        send_password_reset_email(
            customer.email,
            reset_link
        )

        db.session.commit()

        return jsonify(generic_response), 200

    except Exception:

        db.session.rollback()

        current_app.logger.exception(
            "Password reset email could not be sent"
        )

        return jsonify({
            "success": False,
            "message": "Unable to process your request right now. Please try again later."
        }), 503


# =====================================================
# CUSTOMER RESET PASSWORD
# =====================================================

@customer_auth_bp.route("/reset-password", methods=["POST"])
def reset_password():

    data = request.get_json(silent=True) or {}

    token = data.get("token", "")

    password = data.get("password", "")

    confirm_password = data.get("confirm_password", "")

    if not isinstance(token, str) or not token:
        return jsonify({
            "success": False,
            "message": "Reset token is required"
        }), 400

    if not isinstance(password, str) or not isinstance(confirm_password, str):
        return jsonify({
            "success": False,
            "message": "Invalid password"
        }), 400

    if not password or not confirm_password:
        return jsonify({
            "success": False,
            "message": "All fields are required"
        }), 400

    if password != confirm_password:
        return jsonify({
            "success": False,
            "message": "Passwords do not match"
        }), 400

    if not validate_password(password):
        return jsonify({
            "success": False,
            "message": "Password must contain at least 8 characters, one uppercase letter, one lowercase letter, and one number"
        }), 400

    # Hash the received reset token

    token_hash = hashlib.sha256(
        token.encode("utf-8")
    ).hexdigest()

    try:

        # Lock the token row to prevent simultaneous reuse

        reset_record = PasswordResetToken.query.filter_by(
            token_hash=token_hash
        ).with_for_update().first()

        if not reset_record:
            return jsonify({
                "success": False,
                "message": "Invalid or expired password reset link"
            }), 400

        now = datetime.now(timezone.utc)

        expires_at = reset_record.expires_at

        if expires_at.tzinfo is None:
            expires_at = expires_at.replace(
                tzinfo=timezone.utc
            )

        if reset_record.used_at is not None or expires_at <= now:
            return jsonify({
                "success": False,
                "message": "Invalid or expired password reset link"
            }), 400

        customer = db.session.get(
            Customer,
            reset_record.customer_id
        )

        if not customer:
            return jsonify({
                "success": False,
                "message": "Customer account not found"
            }), 404

        # Update password using existing hashing method

        customer.set_password(password)

        # Mark reset token as used

        reset_record.used_at = now

        db.session.commit()

        return jsonify({
            "success": True,
            "message": "Password reset successfully. Please login with your new password."
        }), 200

    except Exception:

        db.session.rollback()

        current_app.logger.exception(
            "Password reset failed"
        )

        return jsonify({
            "success": False,
            "message": "Unable to reset password. Please try again."
        }), 500
