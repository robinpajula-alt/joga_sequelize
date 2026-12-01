'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.bulkInsert('ArticleTags', [
      {articleId: 4, tagId: 2, createdAt: new Date(), updatedAt: new Date()},
      {articleId: 4, tagId: 5, createdAt: new Date(), updatedAt: new Date()},
      {articleId: 4, tagId: 7, createdAt: new Date(), updatedAt: new Date()},
      {articleId: 5, tagId: 1, createdAt: new Date(), updatedAt: new Date()},
      {articleId: 5, tagId: 3, createdAt: new Date(), updatedAt: new Date()},
      {articleId: 5, tagId: 6, createdAt: new Date(), updatedAt: new Date()},
      {articleId: 6, tagId: 1, createdAt: new Date(), updatedAt: new Date()},
      {articleId: 6, tagId: 4, createdAt: new Date(), updatedAt: new Date()},
    ]);
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete('ArticleTags', null, {});
  }
};
