'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    /**
     * Add seed commands here.
     *
     * Example:
     * await queryInterface.bulkInsert('People', [{
     *   name: 'John Doe',
     *   isBetaMember: false
     * }], {});
    */

       await queryInterface.bulkInsert('Users', [{
        email: 'johndoe@example.com',
        password: 'password123',
        username: 'johndoe',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        email: 'johndoe@example.com',
        password: 'password123',
        username: 'johndoe',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        email: 'johndoe@example.com',
        password: 'password123',
        username: 'johndoe',
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ], {});
  },

  down: async (queryInterface, Sequelize) => {
    /**
     * Add commands to revert seed here.
     *
     * Example:
     * await queryInterface.bulkDelete('People', null, {});
     */
  }
};
