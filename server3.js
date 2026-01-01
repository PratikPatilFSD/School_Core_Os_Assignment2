const http = require('http');
const { Client } = require('pg');

/* PostgreSQL connection */
const client = new Client({
    user: 'postgres',
    host: 'localhost',
    database: 'school_db',
    password: 'Pratik@2610',
    port: 5432
});

client.connect()
    .then(() => console.log('PostgreSQL connected'))
    .catch(err => console.error('DB connection error', err));

/* Create HTTP server */
const server = http.createServer((req, res) => {

    /* POST /franchise */
    if (req.method === 'POST' && req.url === '/franchise') {
        let body = '';
        req.on('data', chunk => body += chunk);
        req.on('end', async () => {
            try {
                const data = JSON.parse(body);
                if (!data.franchise_name) {
                    res.writeHead(400);
                    return res.end('franchise_name is required');
                }
                await client.query(
                    'INSERT INTO franchise (franchise_name) VALUES ($1)',
                    [data.franchise_name]
                );
                res.writeHead(201);
                res.end('Franchise inserted successfully');
            } catch (err) {
                console.error(err);
                res.writeHead(500);
                res.end('Server error');
            }
        });
    }

    /* POST /institute */
    else if (req.method === 'POST' && req.url === '/institute') {
        let body = '';
        req.on('data', chunk => body += chunk);
        req.on('end', async () => {
            try {
                const data = JSON.parse(body);
                if (!data.franchise_id || !data.institute_name) {
                    res.writeHead(400);
                    return res.end('franchise_id and institute_name are required');
                }
                await client.query(
                    'INSERT INTO institute (franchise_id, institute_name) VALUES ($1, $2)',
                    [data.franchise_id, data.institute_name]
                );
                res.writeHead(201);
                res.end('Institute inserted successfully');
            } catch (err) {
                console.error(err);
                res.writeHead(500);
                res.end('Server error');
            }
        });
    }

    /* POST /class */
    else if (req.method === 'POST' && req.url === '/class') {
        let body = '';
        req.on('data', chunk => body += chunk);
        req.on('end', async () => {
            try {
                const data = JSON.parse(body);
                if (!data.institute_id || !data.class_name) {
                    res.writeHead(400);
                    return res.end('institute_id and class_name are required');
                }
                await client.query(
                    'INSERT INTO class (institute_id, class_name) VALUES ($1, $2)',
                    [data.institute_id, data.class_name]
                );
                res.writeHead(201);
                res.end('Class inserted successfully');
            } catch (err) {
                console.error(err);
                res.writeHead(500);
                res.end('Server error');
            }
        });
    }

    /* POST /parent */
    else if (req.method === 'POST' && req.url === '/parent') {
        let body = '';
        req.on('data', chunk => body += chunk);
        req.on('end', async () => {
            try {
                const data = JSON.parse(body);
                if (!data.institute_id || !data.parent_name || !data.phone) {
                    res.writeHead(400);
                    return res.end('institute_id, parent_name, phone are required');
                }
                await client.query(
                    'INSERT INTO parent (institute_id, parent_name, phone) VALUES ($1, $2, $3)',
                    [data.institute_id, data.parent_name, data.phone]
                );
                res.writeHead(201);
                res.end('Parent inserted successfully');
            } catch (err) {
                console.error(err);
                res.writeHead(500);
                res.end('Server error');
            }
        });
    }

    /* POST /student */
    else if (req.method === 'POST' && req.url === '/student') {
        let body = '';
        req.on('data', chunk => body += chunk);
        req.on('end', async () => {
            try {
                const data = JSON.parse(body);

                // Validation
                if (
                    !data.student_name ||
                    !data.institute_id ||
                    !data.class_id ||
                    !data.parent_id
                ) {
                    res.writeHead(400);
                    return res.end(
                        'student_name, institute_id, class_id, parent_id are required'
                    );
                }

                await client.query(
                    `INSERT INTO student 
           (student_name, institute_id, class_id, parent_id)
           VALUES ($1, $2, $3, $4)`,
                    [
                        data.student_name,
                        data.institute_id,
                        data.class_id,
                        data.parent_id
                    ]
                );

                res.writeHead(201);
                res.end('Student inserted successfully');

            } catch (err) {
                console.error(err);
                res.writeHead(500);
                res.end('Server error');
            }
        });
    }

    /* GET /student */
    else if (req.method === 'GET' && req.url === '/student') {
        try {
            client.query(
                'SELECT * FROM student',
                (err, result) => {
                    if (err) {
                        console.error(err);
                        res.writeHead(500);
                        return res.end('Database error');
                    }

                    res.writeHead(200, { 'Content-Type': 'application/json' });
                    res.end(JSON.stringify(result.rows));
                }
            );
        } catch (err) {
            console.error(err);
            res.writeHead(500);
            res.end('Server error');
        }
    }

    /* Default route */
    else {
        res.writeHead(404);
        res.end('Route not found');
    }

});



/* Start server */
server.listen(3000, () => {
    console.log('Server running on port 3000');
});
