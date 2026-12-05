from flask import Blueprint, request, jsonify

from flask_jwt_extended import jwt_required, get_jwt_identity

from extensions import db
from models.customer import Customer
from models.enquiry import CustomerEnquiry


enquiries_bp = Blueprint(
    "customer_enquiries",
    __name__,
    url_prefix="/api/customer/enquiries"
)


# Submit a new enquiry
@enquiries_bp.route("", methods=["POST"])
@jwt_required()
def create_enquiry():

    customer_id = int(get_jwt_identity())

    customer = db.session.get(Customer, customer_id)

    if not customer or not customer.is_active:
        return jsonify({
            "success": False,
            "message": "Customer account not found or inactive"
        }), 404

    data = request.get_json(silent=True) or {}

    subject = data.get("subject")
    enquiry_type = data.get("enquiry_type")
    message = data.get("message")

    if not all(isinstance(value, str) for value in [
        subject, enquiry_type, message
    ]):
        return jsonify({
            "success": False,
            "message": "All enquiry fields are required"
        }), 400

    subject = subject.strip()
    enquiry_type = enquiry_type.strip()
    message = message.strip()

    if not subject or not enquiry_type or not message:
        return jsonify({
            "success": False,
            "message": "All enquiry fields are required"
        }), 400

    if len(subject) > 200 or len(enquiry_type) > 100 or len(message) > 5000:
        return jsonify({
            "success": False,
            "message": "One or more fields exceed the allowed length"
        }), 400

    enquiry = CustomerEnquiry(
        customer_id=customer_id,
        subject=subject,
        enquiry_type=enquiry_type,
        message=message
    )

    try:
        db.session.add(enquiry)
        db.session.commit()

        return jsonify({
            "success": True,
            "message": "Enquiry submitted successfully",
            "enquiry": enquiry.to_dict()
        }), 201

    except Exception:
        db.session.rollback()

        return jsonify({
            "success": False,
            "message": "Unable to submit enquiry"
        }), 500


# Get all enquiries belonging to the logged-in customer
@enquiries_bp.route("", methods=["GET"])
@jwt_required()
def get_customer_enquiries():

    customer_id = int(get_jwt_identity())

    enquiries = CustomerEnquiry.query.filter_by(
        customer_id=customer_id
    ).order_by(
        CustomerEnquiry.created_at.desc()
    ).all()

    return jsonify({
        "success": True,
        "total": len(enquiries),
        "enquiries": [
            enquiry.to_dict() for enquiry in enquiries
        ]
    }), 200


# Get one enquiry
@enquiries_bp.route("/<int:enquiry_id>", methods=["GET"])
@jwt_required()
def get_single_enquiry(enquiry_id):

    customer_id = int(get_jwt_identity())

    enquiry = CustomerEnquiry.query.filter_by(
        id=enquiry_id,
        customer_id=customer_id
    ).first()

    if not enquiry:
        return jsonify({
            "success": False,
            "message": "Enquiry not found"
        }), 404

    return jsonify({
        "success": True,
        "enquiry": enquiry.to_dict()
    }), 200