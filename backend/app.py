from flask import Flask
from flask_cors import CORS

from config import Config
from routes.home import home

app = Flask(__name__)
app.config.from_object(Config)

CORS(app)

app.register_blueprint(home)

if __name__ == "__main__":
    app.run(debug=True)