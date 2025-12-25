from flask import Flask, request, jsonify, make_response
from flask_cors import CORS
from flask_jwt_extended import JWTManager, create_access_token, create_refresh_token, jwt_required, get_jwt_identity
from werkzeug.security import generate_password_hash, check_password_hash
import os
import uuid
from datetime import timedelta

app = Flask(__name__)
CORS(app, supports_credentials=True)  # Enable CORS with credentials support

# Configuration
app.config['JWT_SECRET_KEY'] = os.environ.get('JWT_SECRET_KEY', 'your-super-secret-key-change-in-production')
app.config['JWT_ACCESS_TOKEN_EXPIRES'] = timedelta(minutes=30)
app.config['JWT_REFRESH_TOKEN_EXPIRES'] = timedelta(days=7)

# Initialize JWT
jwt = JWTManager(app)

# Simple in-memory storage for demo purposes
# In production, use a proper database
users_db = {}
profiles_db = {}

@app.route("/")
def hello():
    return jsonify({"message": "AI-Native Textbook Authentication API"})

@app.route("/api/auth/register", methods=["POST"])
def register():
    try:
        data = request.get_json()
        email = data.get('email')
        password = data.get('password')
        software_experience = data.get('software_experience', 'beginner')
        hardware_experience = data.get('hardware_experience', 'beginner')

        # Basic validation
        if not email or not password:
            return jsonify({"success": False, "message": "Email and password are required"}), 400

        # Check if user already exists
        if email in users_db:
            return jsonify({"success": False, "message": "Email already registered"}), 409

        # Create user
        user_id = str(uuid.uuid4())
        hashed_password = generate_password_hash(password)

        users_db[email] = {
            'id': user_id,
            'email': email,
            'password': hashed_password
        }

        # Create profile
        profiles_db[user_id] = {
            'user_id': user_id,
            'software_experience': software_experience,
            'hardware_experience': hardware_experience
        }

        # Create tokens
        access_token = create_access_token(identity=email)
        refresh_token = create_refresh_token(identity=email)

        # Create response with secure cookies
        response = make_response(jsonify({
            "success": True,
            "user": {
                "id": user_id,
                "email": email
            },
            "token": access_token,
            "refresh_token": refresh_token
        }))

        # Set secure cookies for tokens
        response.set_cookie(
            'access_token',
            access_token,
            httponly=True,
            secure=False,  # Set to True in production with HTTPS
            samesite='Lax',
            max_age=1800  # 30 minutes
        )
        response.set_cookie(
            'refresh_token',
            refresh_token,
            httponly=True,
            secure=False,  # Set to True in production with HTTPS
            samesite='Lax',
            max_age=604800  # 7 days
        )

        return response
    except Exception as e:
        return jsonify({"success": False, "message": str(e)}), 500

@app.route("/api/auth/login", methods=["POST"])
def login():
    try:
        data = request.get_json()
        email = data.get('email')
        password = data.get('password')

        # Validate input
        if not email or not password:
            return jsonify({"success": False, "message": "Email and password are required"}), 400

        # Check if user exists and password is correct
        user = users_db.get(email)
        if not user or not check_password_hash(user['password'], password):
            return jsonify({"success": False, "message": "Invalid email or password"}), 401

        # Create tokens
        access_token = create_access_token(identity=email)
        refresh_token = create_refresh_token(identity=email)

        # Create response with secure cookies
        response = make_response(jsonify({
            "success": True,
            "user": {
                "id": user['id'],
                "email": user['email']
            },
            "token": access_token,
            "refresh_token": refresh_token
        }))

        # Set secure cookies for tokens
        response.set_cookie(
            'access_token',
            access_token,
            httponly=True,
            secure=False,  # Set to True in production with HTTPS
            samesite='Lax',
            max_age=1800  # 30 minutes
        )
        response.set_cookie(
            'refresh_token',
            refresh_token,
            httponly=True,
            secure=False,  # Set to True in production with HTTPS
            samesite='Lax',
            max_age=604800  # 7 days
        )

        return response
    except Exception as e:
        return jsonify({"success": False, "message": str(e)}), 500

@app.route("/api/auth/logout", methods=["POST"])
@jwt_required()
def logout():
    try:
        # In a real implementation, we would add the token to a blacklist
        # For this demo, we just return success to indicate the client should clear the token
        response = make_response(jsonify({"success": True}))

        # Clear cookies
        response.set_cookie(
            'access_token',
            '',
            httponly=True,
            secure=False,
            samesite='Lax',
            max_age=0
        )
        response.set_cookie(
            'refresh_token',
            '',
            httponly=True,
            secure=False,
            samesite='Lax',
            max_age=0
        )

        return response
    except Exception as e:
        return jsonify({"success": False, "message": str(e)}), 500

@app.route("/api/auth/token/refresh", methods=["POST"])
def refresh_token():
    try:
        refresh_token = request.form.get('refresh_token')
        if not refresh_token:
            return jsonify({"success": False, "message": "Refresh token required"}), 400

        # In a real implementation, we would validate the refresh token
        # For this demo, we'll just create new tokens
        # Get the identity from the refresh token
        from flask_jwt_extended import decode_token
        try:
            decoded_token = decode_token(refresh_token)
            identity = decoded_token['sub']
        except Exception:
            return jsonify({"success": False, "message": "Invalid refresh token"}), 401

        # Check if user still exists
        if identity not in users_db:
            return jsonify({"success": False, "message": "User no longer exists"}), 401

        # Create new tokens
        new_access_token = create_access_token(identity=identity)
        new_refresh_token = create_refresh_token(identity=identity)

        return jsonify({
            "success": True,
            "access_token": new_access_token,
            "refresh_token": new_refresh_token,
            "token_type": "bearer"
        })
    except Exception as e:
        return jsonify({"success": False, "message": str(e)}), 500

@app.route("/api/auth/profile", methods=["GET"])
@jwt_required()
def get_profile():
    try:
        current_user_email = get_jwt_identity()
        user = users_db.get(current_user_email)

        if not user:
            return jsonify({"success": False, "message": "User not found"}), 404

        profile = profiles_db.get(user['id'])
        if not profile:
            return jsonify({"success": False, "message": "Profile not found"}), 404

        return jsonify({
            "success": True,
            "profile": {
                "user_id": profile['user_id'],
                "software_experience": profile['software_experience'],
                "hardware_experience": profile['hardware_experience']
            }
        })
    except Exception as e:
        return jsonify({"success": False, "message": str(e)}), 500

@app.route("/api/auth/profile", methods=["PUT"])
@jwt_required()
def update_profile():
    try:
        current_user_email = get_jwt_identity()
        user = users_db.get(current_user_email)

        if not user:
            return jsonify({"success": False, "message": "User not found"}), 404

        data = request.get_json()
        software_experience = data.get('software_experience')
        hardware_experience = data.get('hardware_experience')

        # Validate experience levels
        valid_levels = ["beginner", "intermediate", "advanced"]
        if software_experience and software_experience not in valid_levels:
            return jsonify({"success": False, "message": "Invalid software experience level"}), 400

        if hardware_experience and hardware_experience not in valid_levels:
            return jsonify({"success": False, "message": "Invalid hardware experience level"}), 400

        profile = profiles_db.get(user['id'])
        if not profile:
            return jsonify({"success": False, "message": "Profile not found"}), 404

        # Update profile
        if software_experience:
            profile['software_experience'] = software_experience
        if hardware_experience:
            profile['hardware_experience'] = hardware_experience

        return jsonify({
            "success": True,
            "profile": {
                "user_id": profile['user_id'],
                "software_experience": profile['software_experience'],
                "hardware_experience": profile['hardware_experience']
            }
        })
    except Exception as e:
        return jsonify({"success": False, "message": str(e)}), 500

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8000, debug=True)