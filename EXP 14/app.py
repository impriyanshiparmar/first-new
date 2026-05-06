from flask import Flask, render_template, request

app = Flask(__name__)

@app.route('/', methods=['GET', 'POST'])
def home():
    message = ""
    
    if request.method == 'POST':
        name = request.form['name']
        message = f"Thank you {name}! Feedback received."

    return render_template('form.html', msg=message)

if __name__ == "__main__":
    app.run(debug=True)