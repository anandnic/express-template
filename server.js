import express from 'express';
import path from 'path';
import posts from './routes/posts.js';
import logger from './middleware/logger.js'
import errorHandler from './middleware/error.js';
import notFound from './middleware/notfound.js';
import {fileURLToPath} from 'url';
const PORT = process.env.PORT;
const app = express();

app.set('view engine', 'ejs');
app.set('views', 'views');
app.get('/ejs', (req, res) => {
  res.render('index', {
    title: 'Welcome',
    message: 'This is the EJS page',
    persons:['John', 'Jane', 'Doe']
  });
})

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
app.use(express.static(path.join(__dirname,'public')))
app.use(express.json());
app.use(express.urlencoded({ extended: false }))
app.use(logger);
app.use('/api/posts', posts);
app.use(notFound);
app.use(errorHandler);
app.listen(PORT, () => console.log(`Server running in port : ${PORT}`));