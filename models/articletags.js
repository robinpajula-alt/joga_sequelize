'use strict';
const {
  Model
} = require('sequelize');
const article = require('./article');
module.exports = (sequelize, DataTypes) => {
  class ArticleTags extends Model {
    static associate(models) {
      this.belongsTo(models.Article, {
        foreignKey: 'articleId',
      });
      this.belongsTo(models.Tag, {
        foreignKey: 'tagId',
      });
    }
  }
  ArticleTags.init({
    articleId: DataTypes.INTEGER,
    tagId: DataTypes.INTEGER
  }, {
    sequelize,
    modelName: 'ArticleTags',
  });
  return ArticleTags;
};