const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
const app = express()
const port = 5000
const bodyParser = require('body-parser')
const jwt = require('jsonwebtoken')

const secret = '2e4b9ff726e89c46b5c82df735f5bbc09f031e2e5bbab75088706cb1291f0471fb96754dfc7f43a80d7eff895b49ffd6cb12048f3b7d43f5be131e573a79afd1'


app.use(cors())
app.use(bodyParser.json())
app.use(express.json())

mongoose.connect('mongodb://localhost:27017/project2', {
    useNewUrlParser: true,
    useUnifiedTopology: true
})

const questionSchema = new mongoose.Schema({
    question: String,
    options: [String],
    answer: String,
    category: String
})

const Question = mongoose.model('Question', questionSchema)

app.post('/add-question', async (req, res) => {
    const { question, options, answer, category } = req.body;
    try {
        console.log('Received question:', req.body);
        const newQuestion = new Question({ question, options, answer, category });
        await newQuestion.save();
        res.send('Question added');
    } catch (err) {
        console.error('Error adding question:', err);
        res.status(500).send('Failed to add question');
    }
});

const userSchema = new mongoose.Schema({
    username: { type: String, unique: true },
    password: String
})

const User = mongoose.model('User', userSchema)

app.post('/register', async (req, res) => {
    const { username, password } = req.body;
    try {
        const newUser = new User({ username, password })
        await newUser.save()
        res.send('User registered')
    } catch (error) {
        console.error('Register Failed', error)
        res.status(500).send('Error Registering User')
    }
})

app.post('/login', async (req, res) => {
    const { username, password } = req.body;
    try {
        const user = await User.findOne({ username })
        if (!user || user.password !== password) {
            return res.status(401).send('Invalid Credentials')
        }
        const token = jwt.sign({ userId: user._id }, secret, { expiresIn: '1h' })
        res.json({ token })
    } catch (error) {
        console.error('Login error', error)
        res.status(500).send('Error logging in')
    }
})

app.get('/questions/:category', async (req, res) => {
    const { category } = req.params;
    const questions = await Question.find({ category })
    res.json(questions)
})

app.get('/questions', async (req, res) => {
    const questions = await Question.find();
    res.json(questions)
})

app.get('/categories', async (req, res) => {
    const categories = await Question.distinct('category')
    res.json(categories)
})

const progressSchema = new mongoose.Schema({
    userId: mongoose.Schema.Types.ObjectId,
    category: String,
    correctAnswers: Number,
    wrongAnswers: Number
})

const Progress = mongoose.model('Progress', progressSchema)

const authenticate = (req, res, next) => {
    const token = req.headers.authorization?.split(' ')[1]
    if (token) {
        jwt.verify(token, secret, (err, decoded) => {
            if (err) {
                return res.status(401).send('Invalid Token')
            } else {
                req.userId = decoded.userId
                next()
            }
        })
    } else {
        res.status(401).send('Access Denied')
    }
}

app.post('/save-progress', authenticate, async (req, res) => {
    const { category, correctAnswers, wrongAnswers } = req.body;
    try {
        const progress = new Progress({ userId: req.userId, category, correctAnswers, wrongAnswers });
        await progress.save();
        res.send('New progress entry saved');
    } catch (err) {
        console.error('Failed to save progress:', err);
        res.status(500).send('Server error');
    }
});

app.get('/progress', authenticate, async (req, res) => {
    const userProgress = await Progress.find({ userId: req.userId });
    const allQuestions = await Question.find();

    const categoryTotals = {};
    allQuestions.forEach((q) => {
        categoryTotals[q.category] = (categoryTotals[q.category] || 0) + 1;
    });

    const result = userProgress.map((item) => {
        const total = categoryTotals[item.category] || 0;
        const attempted = item.correctAnswers + item.wrongAnswers;
        const progressPercent = total > 0 ? ((attempted / total) * 100).toFixed(2) : '0.00';
        const accuracyPercent = attempted > 0 ? ((item.correctAnswers / attempted) * 100).toFixed(2) : '0.00';

        return {
            category: item.category,
            correctAnswers: item.correctAnswers,
            wrongAnswers: item.wrongAnswers,
            progressPercent,
            accuracyPercent
        };
    });

    res.json(result);
});

app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`)
});
