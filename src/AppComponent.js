import React from 'react';
import { Link } from 'react-router-dom';


export default function AppComponent() {
  return (
    <div>
      <div>
      <div className="main-page">
    
     
      <div className="page-title">
        <h1>नल कनेक्शन हेतु आवेदन पत्र</h1>
        <p>आवेदन करने से पहले निम्नलिखित जानकारी एवं दस्तावेज तैयार रखें।</p>
      </div>

      <div className="content">
        
        <section className="section">
          <h2>परिचय (Introduction)</h2>

          <p>
            नगर पालिक निगम द्वारा नागरिकों को नवीन नल कनेक्शन
            प्रदान करने हेतु ऑनलाइन आवेदन की सुविधा उपलब्ध कराई
            जाती है। इच्छुक आवेदक इस पोर्टल के माध्यम से
            नवीन जल कनेक्शन हेतु आवेदन कर सकते हैं।
          </p>

          <p>
            आवेदन करने से पहले आवेदक को अपनी व्यक्तिगत जानकारी,
            मकान संबंधी जानकारी, मकान स्वामी की जानकारी तथा
            आवश्यक दस्तावेज तैयार रखने होंगे।
          </p>
        </section>

        
        <section className="section">
          <h2>1. आवेदक की जानकारी</h2>

          <ul>
            <li>आवेदक का नाम</li>
            <li>पिता का नाम</li>
            <li>मोबाइल नंबर</li>
            <li>पूरा पता</li>
          </ul>
        </section>

        <section className="section">
          <h2>2. घर की जानकारी</h2>

          <ul>
            <li>प्रॉपर्टी आईडी</li>
            <li>जोन का चयन</li>
            <li>वार्ड का चयन</li>
            <li>जिस मकान में नल लगाना है, उस मकान का क्रमांक</li>
            <li>वार्षिक किराया</li>
          </ul>
        </section>

        
        <section className="section">
          <h2>3. घर स्वामी की जानकारी</h2>

          <ul>
            <li>घर स्वामी का नाम</li>
            <li>पिता का नाम</li>
            <li>घर स्वामी का पूरा पता</li>
          </ul>
        </section>

        
        <section className="section">
          <h2>4. अन्य जानकारी</h2>

          <ul>
            <li>प्रमुख जलवाहिनी से नल लेने वाली वृत्ति (Size)</li>
            <li>प्रमुख जलवाहिनी का प्रकार</li>
            <li>समीपस्थ मार्ग का नाम</li>
            <li>प्राथमिक सर्किट की वृत्ति (आधा इंच या पौन इंच)</li>
            <li>भवन निर्माण की स्थिति</li>
            <li>घरेलू उपयोग (Domestic Purpose)</li>
            <li>कारखाना संबंधी जानकारी</li>
            <li>आवास गृह (Hostel)</li>
            <li>भोजनालय (Restaurant)</li>
            <li>आवास गृह भोजनालय (Lodging Boarding)</li>
            <li>पुराने जल प्रवाह संबंधी जानकारी (हाँ / नहीं)</li>
            <li>नया जल प्रवाह लेने का विवरण</li>
            <li>नलकार का नाम जिसके द्वारा कार्य संपन्न हुआ</li>
          </ul>
        </section>

        
        <section className="section">
          <h2>5. आवश्यक दस्तावेज (Document Requirements) (PDF)</h2>

          <p>
            आवेदन करते समय निम्नलिखित दस्तावेज अपलोड करने होंगे:
          </p>

          <div className="document-box">

            <div className="document">
              <h3>01. मानचित्र अपलोड</h3>
              <p>संबंधित मकान एवं नल कनेक्शन का मानचित्र।</p>
            </div>

            <div className="document">
              <h3>02. शपथ पत्र *</h3>
              <p>आवेदन के साथ शपथ पत्र अपलोड करना अनिवार्य है।</p>
            </div>

            <div className="document">
              <h3>03. रसीद *</h3>
              <p>आवेदन के साथ संबंधित रसीद अपलोड करना अनिवार्य है।</p>
            </div>

          </div>
        </section>

       
        <section className="section instruction">
          <h2>6. महत्वपूर्ण निर्देश (Important Instructions)</h2>

          <ul>
            <li>आवेदन में सभी आवश्यक जानकारी सही-सही भरें।</li>
            <li>मोबाइल नंबर सही दर्ज करें।</li>
            <li>सभी आवश्यक दस्तावेज स्पष्ट एवं पढ़ने योग्य होने चाहिए।</li>
            <li>जिन जानकारियों के आगे (*) लगा है, उन्हें भरना अनिवार्य है।</li>
            <li>आवेदन जमा करने से पहले सभी जानकारी जाँच लें।</li>
          </ul>
        </section>

        
        <div className="apply-section">

    <div className="button-container">

        <div className="button-box">
            <p>
                आवेदन करने के लिए नीचे दिए गए बटन पर क्लिक करें।
            </p>

            <Link to="/apply" className="apply-btn">
    आवेदन करें (Apply Now)
  </Link>
        </div>

        <div className="button-box">
            <p>
                लॉगिन करने के लिए नीचे दिए गए बटन पर क्लिक करें।
            </p>

           <Link to="/login" className="login-btn">
            लॉगिन करें (Login Now)
           </Link>
        </div>

    </div>
</div>
         </div>
    </div> 
     </div>

   
   
    </div>
  )
}
