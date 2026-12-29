import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './App.css';


const zones = ["मुख्यालय", ...Array.from({ length: 10 }, (_, i) => `जोन ${i + 1}`)];

const wardNames = [
  "वीर सावरकर नगर वार्ड",
  "पं. जवाहर लाल नेहरू वार्ड",
  "संत कबीर दास वार्ड",
  "यतीयनलाल वार्ड",
  "बंजारी माता वार्ड",
  "वीरांगना अवंतीबाई वार्ड",
  "कुशाभाऊ ठाकरे वार्ड",
  "महात्मा गांधी वार्ड",
  "पं. मोतीलाल नेहरू वार्ड",
  "रानी लक्ष्मीबाई वार्ड",
  "डॉ. भीमराव अम्बेडकर वार्ड",
  "कालीमाता वार्ड",
  "राजीव गांधी वार्ड",
  "रमण मंदिर वार्ड",
  "कन्हैयालाल बाजारी वार्ड",
  "वीर शिवाजी वार्ड",
  "ठक्कर बापा वार्ड",
  "बालगंगाधर तिलक वार्ड",
  "डॉ. ए.पी.जे. अब्दुल कलाम वार्ड",
  "रामकृष्ण परमहंस वार्ड",
  "शहीद भगतसिंह वार्ड",
  "पं. ईश्वरी चरण शुक्ल वार्ड",
  "शहीद मनमोहन सिंह बक्शी वार्ड",
  "सरदार वल्लभ भाई पटेल वार्ड",
  "संत रामदास वार्ड",
  "दानवीर भामाशाह वार्ड",
  "इंदिरा गांधी वार्ड",
  "शहीद हेमूकालाणी वार्ड",
  "गुरू गोविन्द सिंह वार्ड",
  "शंकर नगर वार्ड",
  "नेताजी सुभाषचंद्र बोस वार्ड",
  "महर्षि वाल्मीकि वार्ड",
  "शहीद वीरनारायण सिंह वार्ड",
  "पं. रविशंकर शुक्ल वार्ड",
  "हवलदार अब्दुल हमीद वार्ड",
  "तात्यापारा वार्ड",
  "शहीद चूड़ामणि नायक वार्ड",
  "स्वामी आत्मानंद वार्ड",
  "ठाकुर प्यारे लाल वार्ड",
  "पं. दीनदयाल उपाध्याय वार्ड",
  "पं. सुंदर लाल शर्मा वार्ड",
  "महंत लक्ष्मीनारायण दास वार्ड",
  "ब्राह्मणपारा वार्ड",
  "स्वामी विवेकानंद सदर बाजार वार्ड",
  "मौलाना अब्दुल रऊफ वार्ड",
  "सिविल लाईन वार्ड",
  "मदर टेरेसा वार्ड",
  "गुरू घासीदास वार्ड",
  "रानी दुर्गावती वार्ड",
  "पं. विद्याचरण शुक्ल वार्ड",
  "लाल बहादुर शास्त्री वार्ड",
  "डॉ. राजेन्द्र प्रसाद वार्ड",
  "बाबू जगजीवन राम वार्ड",
  "कामरेड सुधीर मुखर्जी वार्ड",
  "रविन्द्रनाथ टैगोर वार्ड",
  "ले. अरविंद दीक्षित वार्ड",
  "भगवती चरण शुक्ल वार्ड",
  "शहीद पंकज विक्रम वार्ड",
  "मोरेश्वर राव गद्रे वार्ड",
  "चन्द्रशेखर आजाद वार्ड",
  "श्यामा प्रसाद मुखर्जी वार्ड",
  "शहीद राजीव पांडे वार्ड",
  "ब्रिगेडियर उस्मान वार्ड",
  "डॉ. विपिन बिहारी सूर वार्ड",
  "महामाया मंदिर वार्ड",
  "वामनराव लाखे वार्ड",
  "भक्तमाता कर्मा वार्ड",
  "डॉ. खूबचंद बघेल वार्ड",
  "माधवराव सप्रे वार्ड",
  "संत रविदास वार्ड"
];

const wards = wardNames.map((name, index) => `${index + 1} - ${name}`);

function Field({
  label,
  name,
  type = 'text',
  required = false,
  disabled = false,
  options = [],
  defaultValue = ''
}) {
  const props = { id: name, name, required, disabled };

  return (
    <div className="reg-field">
      <label htmlFor={name}>
        {label} {required && <span className="required-star">*</span>}
      </label>

      {type === 'select' ? (
        <select {...props} defaultValue={defaultValue}>
          <option value="">{name === "zone" ? "- जोन -" : name === "ward" ? "- वार्ड -" : "- Select -"}</option>
          {options.map(option => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      ) : type === 'textarea' ? (
        <textarea {...props} rows={3} />
      ) : (
        <input
          {...props}
          type={type}
          pattern={type === 'tel' ? '[0-9]{10}' : undefined}
          accept={type === 'file' ? '.pdf,.jpg,.jpeg,.png' : undefined}
        />
      )}
    </div>
  );
}

export default function AppForm() {
  const [message, setMessage] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    setMessage('Form validated. Application storage requires a backend.');
  }

  return (
    <div className="registration-page">
      <div className="reg-top">
        <h1>नल कनेक्शन हेतु आवेदन पत्र</h1>

        <Link to="/login" className="reg-login-btn">
          Login
        </Link>
      </div>

      <form onSubmit={handleSubmit} onReset={() => setMessage('')}>
        <section>
          <h2 className="reg-heading">आवेदक की जानकारी</h2>

          <div className="reg-grid">
            <Field label="आवेदक का नाम" name="applicantName" required />
            <Field label="पिता का नाम" name="fatherName" required />
            <Field label="मोबाइल नंबर" name="mobile" type="tel" required />
            <Field label="पता" name="address" type="textarea" required />
          </div>
        </section>

        <section>
          <h2 className="reg-heading">घर की जानकारी</h2>

          <div className="reg-grid">
            <Field label="प्रॉपर्टी आईडी" name="propertyId" required />

            <Field
              label="जोन"
              name="zone"
              type="select"
              options={zones}
              required
            />

            <Field
              label="वार्ड"
              name="ward"
              type="select"
              options={wards}
              required
            />

            <Field
              label="जिसमें नल लगाना है, उस मकान का क्रमांक"
              name="houseNumber"
              disabled
            />

            <Field label="वार्षिक किराया" name="annualRent" disabled />
          </div>
        </section>

        <section>
          <h2 className="reg-heading">घर स्वामी की जानकारी</h2>

          <div className="reg-grid">
            <Field label="घर स्वामी का नाम" name="ownerName" required />
            <Field label="पिता का नाम" name="ownerFatherName" required />
            <Field
              label="घर स्वामी का पता"
              name="ownerAddress"
              type="textarea"
              required
            />
          </div>
        </section>

        <section>
          <h2 className="reg-heading">अन्य जानकारी</h2>

          <div className="reg-grid">
            <Field
              label="जिस प्रमुख जलवाहिनी से नल लेना है उसकी वृति (Size)"
              name="pipeSize"
              disabled
            />

            <Field
              label="प्रमुख जलवाहिनी का प्रकार"
              name="pipeType"
              disabled
            />

            <Field
              label="समीपस्थ मार्ग का नाम"
              name="roadName"
              disabled
            />

            <Field
              label="प्राथनिया सछिद्र की (वृति Size) (आधा इंच या पौन इंच )"
              name="connectionSize"
              type="select"
              options={['आधा इंच', 'पौन इंच']}
              defaultValue="आधा इंच"
            />

            <Field
              label="भवन निर्माण"
              name="buildingStatus"
              type="select"
              options={['हाँ', 'नहीं']}
              defaultValue="हाँ"
            />

            <Field
              label="घरेलू (Domestic Purpose)"
              name="purpose"
              type="select"
              options={['घरेलू', 'घरेलू एवं व्यावसायिक', 'व्यावसायिक']}
              defaultValue="घरेलू"
            />

            <Field label="कारखाना" name="factory" type="select" disabled />
            <Field label="आवास घर (Hostel)" name="hostel" type="select" disabled />
            <Field label="भोजनालय (Restaurant)" name="restaurant" type="select" disabled />

            <Field
              label="आवास घर भोजनालय (Lodging Boarding)"
              name="lodging"
              type="select"
              disabled
            />

            <Field
              label="समन्धित घर में पुराना जल प्रवाह सम्बन्ध है या नहीं"
              name="oldConnection"
              type="select"
              options={['हाँ', 'नहीं']}
              defaultValue="हाँ"
            />

            <Field
              label="यदि है तो नया जल प्रवाह लेने का विवरण"
              name="connectionDetails"
              type="textarea"
            />

            <Field
              label="नलकार का नाम जिसके द्वारा कार्य संपन्न हुआ"
              name="plumberName"
              disabled
            />

            <Field label="मानचित्र अपलोड" name="map" type="file" />

            <Field
              label="शपथ पत्र"
              name="affidavit"
              type="file"
              required
            />

            <Field
              label="रसीद"
              name="receipt"
              type="file"
              required
            />
          </div>
        </section>

        <div className="reg-actions">
          <p>
            सबमिट करने से पूर्व <span className="required-star">*</span>
            {' '}चिन्हित सभी जानकारियाँ भरें।
          </p>

          <button type="submit" className="reg-submit-btn">
            Submit
          </button>

          <button type="reset" className="reg-reset-btn">
            Reset
          </button>

          <Link to="/login" className="reg-login-btn">
            Login
          </Link>

          <Link to="/" className="reg-back-btn">
            Back
          </Link>

          {message && <p role="status">{message}</p>}
        </div>
      </form>
    </div>
  );
}