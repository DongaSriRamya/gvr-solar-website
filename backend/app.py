from flask import Flask, jsonify
from flask_cors import CORS

from config import Config
from extensions import db, jwt

# Import customer authentication blueprint
from routes.customer_auth import customer_auth_bp

# Import customer enquiry blueprint
from routes.enquiries import enquiries_bp

# Import models so SQLAlchemy can create their tables
from models.customer import Customer
from models.password_reset import PasswordResetToken
from models.enquiry import CustomerEnquiry


def create_app():

    app = Flask(__name__)

    # Load configuration
    app.config.from_object(Config)

    # Enable CORS for React frontend
    CORS(
        app,
        resources={
            r"/*": {
                "origins": [
                    "http://localhost:5173",
                    "http://127.0.0.1:5173",
                    "https://tmfggpv1-5173.inc1.devtunnels.ms"
                ]
            }
        }
    )

    # Initialize database
    db.init_app(app)

    # Initialize JWT
    jwt.init_app(app)

    # Register blueprints
    app.register_blueprint(customer_auth_bp)
    app.register_blueprint(enquiries_bp)

    # Create missing database tables
    with app.app_context():
        db.create_all()

    # Backend health check
    @app.route("/api/health", methods=["GET"])
    def health_check():

        return jsonify({
            "success": True,
            "message": "GVR Solar Backend is running"
        }), 200

    return app


if __name__ == "__main__":

    app = create_app()

    app.run(
        host="0.0.0.0",
        port=5000,
        debug=True
    )