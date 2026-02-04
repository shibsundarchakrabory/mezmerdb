const fs = require('fs');
const path = require('path');

class Collection {
    constructor(db, name) {
        this.db = db;
        this.name = name;
    }

    /**
     * Get all documents in the collection
     * @private
     */
    _getData() {
        return this.db._data[this.name] || [];
    }

    /**
     * Save data to the collection
     * @private
     */
    _setData(data) {
        this.db._data[this.name] = data;
        this.db._save();
    }

    /**
     * Insert a single document
     * @param {Object} doc 
     * @returns {Object} The inserted document
     */
    insertOne(doc) {
        const data = this._getData();
        const newDoc = {
            ...doc,
            _id: doc._id || Math.random().toString(36).substr(2, 9) + Date.now().toString(36)
        };
        data.push(newDoc);
        this._setData(data);
        return newDoc;
    }

    /**
     * Find documents matching a query
     * @param {Object} query 
     * @returns {Array} List of matching documents
     */
    find(query = {}) {
        const data = this._getData();
        return data.filter(doc => {
            return Object.keys(query).every(key => doc[key] === query[key]);
        });
    }

    /**
     * Find the first document matching a query
     * @param {Object} query 
     * @returns {Object|null}
     */
    findOne(query = {}) {
        const data = this._getData();
        return data.find(doc => {
            return Object.keys(query).every(key => doc[key] === query[key]);
        }) || null;
    }

    /**
     * Update the first document matching a query
     * @param {Object} query 
     * @param {Object} update 
     * @returns {Object|null} The updated document
     */
    updateOne(query, update) {
        const data = this._getData();
        const index = data.findIndex(doc => {
            return Object.keys(query).every(key => doc[key] === query[key]);
        });

        if (index !== -1) {
            data[index] = { ...data[index], ...update };
            this._setData(data);
            return data[index];
        }
        return null;
    }

    /**
     * Delete the first document matching a query
     * @param {Object} query 
     * @returns {Boolean} Success
     */
    deleteOne(query) {
        const data = this._getData();
        const index = data.findIndex(doc => {
            return Object.keys(query).every(key => doc[key] === query[key]);
        });

        if (index !== -1) {
            data.splice(index, 1);
            this._setData(data);
            return true;
        }
        return false;
    }

    /**
     * Count documents in collection
     * @returns {Number}
     */
    count() {
        return this._getData().length;
    }
}

class MezmerDB {
    constructor(filePath) {
        this.filePath = path.resolve(filePath);
        this._data = {};
        this._load();
    }

    /**
     * Load data from file
     * @private
     */
    _load() {
        if (fs.existsSync(this.filePath)) {
            try {
                const content = fs.readFileSync(this.filePath, 'utf8');
                this._data = JSON.parse(content);
            } catch (err) {
                console.error(`Error loading MezmerDB file: ${err.message}`);
                this._data = {};
            }
        } else {
            this._save();
        }
    }

    /**
     * Save data to file
     * @private
     */
    _save() {
        try {
            const dir = path.dirname(this.filePath);
            if (!fs.existsSync(dir)) {
                fs.mkdirSync(dir, { recursive: true });
            }
            fs.writeFileSync(this.filePath, JSON.stringify(this._data, null, 2), 'utf8');
        } catch (err) {
            console.error(`Error saving MezmerDB file: ${err.message}`);
        }
    }

    /**
     * Access a collection
     * @param {String} name 
     * @returns {Collection}
     */
    collection(name) {
        return new Collection(this, name);
    }
}

module.exports = { MezmerDB };
