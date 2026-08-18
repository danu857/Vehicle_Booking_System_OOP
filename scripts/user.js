// USER CLASS
// Represents the "users" collection in db.json.
// The object name is passed to the constructor from the db.json collection name.
// User CRUD operations are implemented as member functions.

class User {
    constructor(data = {}, objectName) {
        if (!objectName) {
            throw new Error("User constructor requires the db.json object name.");
        }

        this.id = data.id || "";
        this.name = data.name || "";
        this.email = data.email || "";
        this.phone = data.phone || "";
        this.address = data.address || "";
        this.password = data.password || "";
        this.role = data.role || "customer";
        this.objectName = objectName;
    }

    // Password hashing using bcrypt (10 salt rounds).
    async hashPassword(password) {
        return await bcrypt.hash(password, 10);
    }

    async verifyPassword(password, hashedPassword) {
        return await bcrypt.compare(password, hashedPassword);
    }

    // READ - get all users
    async getAll() {
        return apiRequest(`${API_BASE_URL}/${this.objectName}`, "GET");
    }

    // READ - get one user by id
    async getById(id) {
        return apiRequest(`${API_BASE_URL}/${this.objectName}/${id}`, "GET");
    }

    // CREATE - hash password before saving the user.
    async create(data = this) {
        const userData = data instanceof User ? data.toJSON() : { ...data };

        if (userData.password) {
            userData.password = await this.hashPassword(userData.password);
        }

        return apiRequest(`${API_BASE_URL}/${this.objectName}`, "POST", userData);
    }

    // UPDATE - update an existing user
    async update(id, data) {
        return apiRequest(`${API_BASE_URL}/${this.objectName}/${id}`, "PUT", data);
    }

    // DELETE - delete a user
    async delete(id) {
        await apiRequest(`${API_BASE_URL}/${this.objectName}/${id}`, "DELETE");
        return true;
    }

    // Find a user using email
    async findByEmail(email) {
        const users = await apiRequest(
            `${API_BASE_URL}/${this.objectName}?email=${encodeURIComponent(email)}`,
            "GET"
        );
        return users[0] || null;
    }

    // Check whether an email already exists
    async emailExists(email) {
        return Boolean(await this.findByEmail(email));
    }

    toJSON() {
        const data = {
            name: this.name,
            email: this.email,
            phone: this.phone,
            address: this.address,
            password: this.password,
            role: this.role
        };

        if (this.id) data.id = this.id;
        return data;
    }
}

// "users" is the exact collection/object name in db.json.
const userService = new User({}, "users");
