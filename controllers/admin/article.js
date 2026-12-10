const Sequelize = require('sequelize');
const sequelize = new Sequelize('mysql://root:qwerty@localhost:3306/joga_sequelize');

const models = require('../../models');

const createArticle = (req, res) => {
    let name = req.body.name
    let slug = req.body.slug
    let image = req.body.image
    let body = req.body.body

    const newArticle = models.Article.create({
        name: name,
        slug: slug,
        image: image,
        body: body,
        published: new Date().toISOString().slice(0, 19).replace('T', ' ')
    })
    .then(article => {
        console.log(article);
        return res.status(200).json({ message: "New article is added" })
    })
    .catch(error => {
        return res.status(500).send(error.message);
    });
}

const updateArticle = (req, res) => {
    let id = req.params.id

    if (req.method === 'GET') {
        models.Article.findByPk(id)
        .then(article => {
            if (!article) {
                return res.status(404).json({ message: "Article not found" })
            }
            return models.Author.findAll()
            .then(authors => {
                return res.status(200).json({ article, authors })
            })
        })
        .catch(error => {
            return res.status(500).send(error.message);
        });
    }

    else if (req.method === 'POST' && req.body.action === 'delete') {
        models.Article.destroy({
            where: {
                id: id
            }
        })
        .then(result => {
            
            if (result === 0) {
                return res.status(404).json({ message: "Article not found" })
            }
            return res.status(200).json({ message: "Article is deleted" })
        })
        .catch(error => {
            return res.status(500).send(error.message);
        });
    }

    else if (req.method === 'POST') {
        let name = req.body.name
        let slug = req.body.slug
        let image = req.body.image
        let body = req.body.body
        let author = req.body.author

        models.Article.update({
            name: name,
            slug: slug,
            image: image,
            body: body,
            author_id: author
        }, {
            where: {
                id: id
            }
        })
        .then(result => {
            if (result[0] === 0) {
                return res.status(404).json({ message: "Article not found or nothing changed" })
            }
            return res.status(200).json({ message: "Article is updated" })
        })
        .catch(error => {
            return res.status(500).send(error.message);
        });
    }
}

module.exports = {
    createArticle,
    updateArticle
};