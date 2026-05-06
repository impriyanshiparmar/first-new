from flask import Flask, render_template, request

app = Flask(__name__)

@app.route('/')
def form():
    name = request.args.get('name', '')
    return render_template('form.html', name=name)

@app.route('/attacker')
def attacker():
    return render_template('attacker.html')

if __name__ == "__main__":
    app.run(debug=True)