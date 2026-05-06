from flask import Flask, render_template

app = Flask(__name__)

# Simple blog data
posts = [
    {"title": "First Post", "content": "This is my first blog"},
    {"title": "Second Post", "content": "Learning Flask is easy"},
]

@app.route('/')
def home():
    return render_template('index.html', posts=posts)

if __name__ == "__main__":
    app.run(debug=True)