from flask import Flask, render_template, request

app = Flask(__name__)

@app.route('/', methods=['GET', 'POST'])
def home():
    message = ""

    if request.method == 'POST':
        username = request.form['username']

        # XSS demo (unsafe)
        message = "Welcome " + username

    return render_template('index.html', msg=message)

if __name__ == "__main__":
    app.run(debug=True)