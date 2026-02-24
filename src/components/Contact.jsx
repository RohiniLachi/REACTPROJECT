import"../styles/contact.css";

function Contact(){
    const handlesubmit=(e)=>{
        e.preventdefault();//preventys page reload
        alert("message sent successfully!");

    };
    return(
        <div classname="contact-container">
            <div classname="contact-card">
                <h2>Contact us</h2>
                <p classmate="subtitle">
                    we'd love to hear from you! reach out for job queries,support,or partnerships.

                </p>
                <div classname="contact-info">
                    <div>
                        <h4>email</h4>
                        <p>support@jobportal.com</p>
                    </div>
                    <div>
                        <h4>Phone</h4>
                        <p>+91 98765 43210</p>
                    </div>
                    <div>
                        <h4>location</h4>
                        <p>Chennai,tamil Nadu ,India</p>
                    </div>

                </div>
                <form classname="contact-form" onSubmit={handlesubmit}>
                    <label>full name</label>
                    <input type="text" placeholder="enter your name"/>
                    <label>Email</label>
                    <input type="email" placeholder="enter your email"/>
                    <label>message</label>
                    <textarea rows="4" placeholder="write a message here"></textarea>
                        <button type="submit">send message</button>
                    
                </form>
            </div>
        </div>
    );
}
export default Contact;