// یک پنل ساده React برای مدیریت کانفیگ V2Ray با قابلیت تعیین تعداد کاربران
// این پروژه کاملاً رایگان و آماده می‌باشد و می‌تواند روی Vercel قرار بگیرد.

import React, { useState } from 'react';
import ReactDOM from 'react-dom/client';

function App() {
  const [services, setServices] = useState([]);
  const [formData, setFormData] = useState({
    serviceName: '',
    duration: '',
    dataLimit: '',
    type: 'معمولی',
    maxUsers: 1
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const addService = () => {
    if (!formData.serviceName || !formData.duration || !formData.dataLimit) {
      alert('لطفاً همه فیلدها را پر کنید.');
      return;
    }
    setServices([...services, { ...formData, id: Date.now() }]);
    setFormData({ serviceName: '', duration: '', dataLimit: '', type: 'معمولی', maxUsers: 1 });
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Tahoma, sans-serif' }}>
      <h1>پنل مدیریت کانفیگ V2Ray</h1>

      <div style={{ marginBottom: '20px', border: '1px solid #ccc', padding: '10px' }}>
        <h2>ایجاد سرویس جدید</h2>
        <input name="serviceName" placeholder="نام سرویس" value={formData.serviceName} onChange={handleChange} /> <br />
        <input name="duration" type="number" placeholder="مدت زمان (روز)" value={formData.duration} onChange={handleChange} /> <br />
        <input name="dataLimit" type="number" placeholder="حجم (گیگ)" value={formData.dataLimit} onChange={handleChange} /> <br />
        <select name="type" value={formData.type} onChange={handleChange}>
          <option value="معمولی">معمولی</option>
          <option value="VIP">VIP</option>
        </select> <br />
        <select name="maxUsers" value={formData.maxUsers} onChange={handleChange}>
          <option value={1}>1 کاربره</option>
          <option value={2}>2 کاربره</option>
          <option value={3}>3 کاربره</option>
          <option value={5}>5 کاربره</option>
        </select> <br />
        <button onClick={addService}>اضافه کردن سرویس</button>
      </div>

      <div>
        <h2>لیست سرویس‌ها</h2>
        {services.length === 0 && <p>هیچ سرویسی اضافه نشده.</p>}
        <ul>
          {services.map(service => (
            <li key={service.id} style={{ marginBottom: '10px', borderBottom: '1px dashed #999', paddingBottom: '5px' }}>
              <b>{service.serviceName}</b> - {service.duration} روز - {service.dataLimit} گیگ - {service.type} - {service.maxUsers} کاربره
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
