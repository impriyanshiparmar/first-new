from flask import Flask, render_template, request

app = Flask(__name__)

@app.route('/', methods=['GET', 'POST'])
def home():
    bmi = ""

    if request.method == 'POST':
        weight = float(request.form['weight'])
        height = float(request.form['height'])

        bmi = round(weight / (height * height), 2)

    return render_template('index.html', bmi=bmi)

if __name__ == "__main__":
    app.run(debug=True)