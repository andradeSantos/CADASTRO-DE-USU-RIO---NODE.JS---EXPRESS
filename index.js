const express = require('express');
const { engine } = require('express-handlebars');
const bodyParser = require('body-parser');
const { Sequelize } = require('sequelize');
const Post = require('./models/login');

// Inicializa o Express
const app = express(); // <- ESSA LINHA É ESSENCIAL!

// CONFIG. HANDLEBARS
app.engine('handlebars', engine({
    defaultLayout: 'main'
}));
app.set('view engine', 'handlebars');

// BODY PARSER
app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

// ROTAS
app.get('/', (req, res) => {
    res.render('form');
});

app.get('/home', (req, res) => {
    Post.findAll().then(function(posts){
        const plainPosts = posts.map(post => post.get({ plain: true }));
        res.render('home', { posts: plainPosts });
    }).catch(function(error){
        console.log("Erro ao buscar posts:", error);
        res.send("Erro ao buscar posts");
    });
});


app.post('/add', (req, res) => {
    Post.create({
        email: req.body.email,
        senha: req.body.senha
    }).then(function() {
        res.redirect('/home');
    }).catch(function(erro) {
        res.send('[ERRO]');
    });
});
app.get('/deletar/:id', (req, res) => {
    Post.destroy({where: {'id': req.params.id}}).then(function(){
        res.redirect('/home')
    }).catch(function(erro){
        res.send('Esta postagem não existe! ')
    })
})

app.listen(8081, () => {
    console.log('Servidor rodando na URL http://localhost:8081');
});
