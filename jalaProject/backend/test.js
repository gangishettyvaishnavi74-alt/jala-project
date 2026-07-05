const mongoose = require('mongoose');
mongoose.connect('mongodb+srv://admin:vaishnavi0103@cluster0.rceekbe.mongodb.net/?retryWrites=true&w=majority')
  .then(() => console.log('Connected!'))
  .catch(err => console.error('FULL ERROR:', err));