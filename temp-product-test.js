const axios = require("axios");
const FormData = require("form-data");
(async () => {
  try {
    const form = new FormData();
    form.append('product_name', 'Test Product');
    form.append('slug', 'test-product-xyz');
    form.append('price', '100');
    form.append('sale_price', '90');
    form.append('status', '1');
    form.append('cat_id', '5');
    form.append('brand_id', '1');
    form.append('qty', '1');
    form.append('description', 'Test');
    const res = await axios.post('http://127.0.0.1:8000/api/products', form, {
      headers: form.getHeaders(),
      maxBodyLength: Infinity,
    });
    console.log('status', res.status);
    console.log(JSON.stringify(res.data, null, 2));
  } catch (e) {
    if (e.response) {
      console.error('status', e.response.status);
      console.error(JSON.stringify(e.response.data, null, 2));
    } else {
      console.error(e.message);
    }
  }
})();
