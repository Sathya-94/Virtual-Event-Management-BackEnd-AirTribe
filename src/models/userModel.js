/**
 * In-memory user store.
 * Provides simple CRUD-like helpers for users.
 * @module models/userModel
 */
let users = [];
let nextId = 1;

/**
 * Create and store a new user in memory.
 * @param {{name:string,email:string,passwordHash:string,role:string}} param0
 * @returns {{id:number,name:string,email:string,passwordHash:string,role:string}}
 */
function createUser({ name, email, passwordHash, role = 'user' }) {
  const user = { id: nextId++, name, email: email.toLowerCase(), passwordHash, role };
  users.push(user);
  return user;
}

/**
 * Find a user by email.
 * @param {string} email
 * @returns {object|undefined}
 */
function findUserByEmail(email) {
  return users.find((u) => u.email === String(email).toLowerCase());
}

/**
 * Find a user by id.
 * @param {number} id
 * @returns {object|undefined}
 */
function findUserById(id) {
  return users.find((u) => u.id === id);
}

module.exports = {
  createUser,
  findUserByEmail,
  findUserById,
  _data: users,
};


