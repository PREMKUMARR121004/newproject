import React from 'react';

function Footer() {
  return (
    <div className="flex flex-col sm:grid sm:grid-cols-2 lg:flex lg:flex-row lg:justify-around lg:items-center gap-6 bg-gray-100 py-6 px-4 sm:px-8 lg:px-10" id="about">

      <div className="flex items-center gap-4">
        <i className="bi bi-truck text-3xl"></i>
        <p>
          <b>Free Shipping</b><br />
          On all orders over $50
        </p>
      </div>

      <div className="flex items-center gap-4">
        <i className="bi bi-shield-check text-3xl"></i>
        <p>
          <b>Secure Payment</b><br />
          100% secure payment
        </p>
      </div>

      <div className="flex items-center gap-4">
        <i className="bi bi-arrow-repeat text-3xl"></i>
        <p>
          <b>Easy Returns</b><br />
          30 days return policy
        </p>
      </div>

      <div className="flex items-center gap-4">
        <i className="bi bi-headset text-3xl"></i>
        <p>
          <b>24/7 Support</b><br />
          Dedicated support
        </p>
      </div>

    </div>
  );
}

export default Footer;