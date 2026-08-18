class Booking {
    constructor(data = {}, objectName) {
        if (!objectName) {
            throw new Error("Booking constructor requires the db.json object name.");
        }
        this.id = data.id || "";
        this.userId = data.userId || "";
        this.customerName = data.customerName || "";
        this.service = data.service || "";
        this.vehicleNumber = data.vehicleNumber || "";
        this.vehicleType = data.vehicleType || "";
        this.bookingDate = data.bookingDate || "";
        this.amount = data.amount || "";
        this.status = data.status || "Pending";
        this.rejectReason = data.rejectReason || "";
        this.suggestedDate = data.suggestedDate || "";
        this.suggestedTime = data.suggestedTime || "";
        this.supportRemarks = data.supportRemarks || "";
        this.objectName = objectName;
    }

    // READ - get all bookings
    async getAll() {
        return apiRequest(`${API_BASE_URL}/${this.objectName}`, "GET");
    }

    // READ - get one booking by id
    async getById(id) {
        return apiRequest(`${API_BASE_URL}/${this.objectName}/${id}`, "GET");
    }

    // CREATE - add a new booking
    async create(data = this) {
        const bookingData = data instanceof Booking ? data.toJSON() : data;
        return apiRequest(`${API_BASE_URL}/${this.objectName}`, "POST", bookingData);
    }

    // UPDATE - update an existing booking
    async update(id, data) {
        return apiRequest(`${API_BASE_URL}/${this.objectName}/${id}`, "PUT", data);
    }

    // DELETE - delete a booking
    async delete(id) {
        await apiRequest(`${API_BASE_URL}/${this.objectName}/${id}`, "DELETE");
        return true;
    }

    // READ - get bookings belonging to one customer
    async getByUserId(userId) {
        return apiRequest(
            `${API_BASE_URL}/${this.objectName}?userId=${encodeURIComponent(userId)}`,
            "GET"
        );
    }

    // UPDATE - change booking status and optional fields
    async updateStatus(id, status, extraFields = {}) {
        const booking = await this.getById(id);
        return this.update(id, { ...booking, ...extraFields, status });
    }

    // UPDATE - accept booking
    async accept(id) {
        return this.updateStatus(id, "Accepted", {
            rejectReason: "",
            suggestedDate: "",
            suggestedTime: ""
        });
    }

    // UPDATE - reject booking
    async reject(id, rejectReason, suggestedDate, suggestedTime) {
        return this.updateStatus(id, "Rejected", {
            rejectReason,
            suggestedDate,
            suggestedTime
        });
    }

    // UPDATE - complete booking
    async complete(id) {
        return this.updateStatus(id, "Completed");
    }

    toJSON() {
        const data = {
            userId: this.userId,
            customerName: this.customerName,
            service: this.service,
            vehicleNumber: this.vehicleNumber,
            vehicleType: this.vehicleType,
            bookingDate: this.bookingDate,
            amount: this.amount,
            status: this.status,
            rejectReason: this.rejectReason,
            suggestedDate: this.suggestedDate,
            suggestedTime: this.suggestedTime,
            supportRemarks: this.supportRemarks
        };

        if (this.id) data.id = this.id;
        return data;
    }
}

// Object created from the Booking class
const bookingService = new Booking({}, "bookings");
