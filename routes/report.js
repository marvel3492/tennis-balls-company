var express = require('express');
var router = express.Router();

function adminonly(req, res, next){
    if (!req.session.isadmin) {
        return res.redirect('/'); // Return to homepage if accessing restricted area.
    }
    next();
}

// ==================================================
// Route to display report menu
// URL: http://localhost:3039/report
// ==================================================
router.get('/', adminonly, function(req, res, next) {
    res.render('report/menu');
});

// ==================================================
// Route to list all records. Display view to list all records
// URL: http://localhost:3039/report/customer
// ==================================================
router.get('/customer', adminonly, function(req, res, next) {
    let query = "SELECT customer_id, firstname, lastname, email, phone, address, city, state, zip, username FROM customer";
    db.all(query, (err, result) => {
        if (err) {
            console.log(err);
            res.render('error', {error: err});
        } else {
            res.render('report/custlist', {allrecs: result});
        }
    });
});

// ==================================================
// Route to list all records. Display view to list all records
// URL: http://localhost:3039/report/product/
// ==================================================
router.get('/product', adminonly, function(req, res, next) {
    let query = "SELECT * FROM product";
    db.all(query, (err, result) => {
        if (err) {
            console.log(err);
            res.render('error', {error: err});
        } else {
            res.render('report/prodlist', {allrecs: result});
        }
    });
});

// ==================================================
// Route to list all records. Display view to list all records
// URL: http://localhost:3039/report/sale/
// ==================================================
router.get('/sale', adminonly, function(req, res, next) {
    let query = "SELECT s.order_id order_id, c.firstname firstname, c.lastname lastname, s.saledate saledate, p.productname productname, o.saleprice saleprice, o.qty qty FROM saleorder s, orderdetail o, product p, customer c WHERE s.order_id = o.order_id AND o.product_id = p.product_id AND s.customer_id = c.customer_id";
    db.all(query, (err, result) => {
        if (err) {
            console.log(err);
            res.render('error', {error: err});
        } else {
            res.render('report/salelist', {allrecs: result});
        }
    });
});

module.exports = router;