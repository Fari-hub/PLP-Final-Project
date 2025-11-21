import os
import mysql.connector
from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

MILESTONES = [5, 10, 15, 20, 25]

# Database connection
def get_conn():
    return mysql.connector.connect(
        host=os.environ.get("DB_HOST", "localhost"),
        user=os.environ.get("DB_USER", "root"),
        password=os.environ.get("DB_PASS", "yourpassword"),
        database=os.environ.get("DB_NAME", "forest_guardian")
    )

def load_state():
    conn = get_conn()
    c = conn.cursor(dictionary=True)
    c.execute("SELECT trees, reached FROM forest WHERE id=1")
    row = c.fetchone()
    conn.close()
    return {
        "trees": row["trees"],
        "reached": eval(row["reached"]) if row and row["reached"] else []
    }

def save_state(trees, reached):
    conn = get_conn()
    c = conn.cursor()
    c.execute("UPDATE forest SET trees=%s, reached=%s WHERE id=1",
              (trees, str(reached)))
    conn.commit()
    conn.close()

def evaluate_milestones(trees, reached):
    return [m for m in MILESTONES if trees >= m and m not in reached]

# Root route
@app.route("/")
def home():
    return "Forest Guardian backend is running 🌳"

@app.route("/plant_tree", methods=["POST"])
def plant_tree():
    payload = request.get_json(force=True)
    count = int(payload.get("count", 1))

    state = load_state()
    trees = state["trees"] + count
    reached = state["reached"][:]
    newly_reached = evaluate_milestones(trees, reached)

    reached += newly_reached
    save_state(trees, reached)

    return jsonify({
        "trees": trees,
        "newlyReached": newly_reached,
        "reachedMilestones": reached
    })

@app.route("/count", methods=["GET"])
def get_count():
    return jsonify(load_state())

@app.route("/reset_area", methods=["POST"])
def reset_area():
    save_state(0, [])
    return jsonify({"trees": 0, "reachedMilestones": []})

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=int(os.environ.get("PORT", 5000)), debug=True)