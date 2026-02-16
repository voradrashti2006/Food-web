import Accordion from 'react-bootstrap/Accordion';
import Header from './Header';


function Contact() {
    return (
        <>
        {/* <Header> */}
        <h1 className='Questions'>Frequently Asked Questions</h1>
            <div className='Accordion'>
                <Accordion>
                    <Accordion.Item eventKey="0">
                        <Accordion.Header>Does Swagath Have A Nationwide Presence?</Accordion.Header>
                        <Accordion.Body>
                            Yes, Swagath has a nationwide presence, covering major locations like Uttar
                            Pradesh, Chandigarh, Delhi, Punjab and Haryana. We want to spread our unique
                            culinary experiences across the country.
                        </Accordion.Body>
                    </Accordion.Item>
                    <Accordion.Item eventKey="1">
                        <Accordion.Header>Does Swagath Source Its Ingredients From Local Farmers?</Accordion.Header>
                        <Accordion.Body>
                            Absolutely! We proudly source our ingredients from local farmers, ensuring
                            freshness and supporting the community. This allows us to make the best of
                            dishes that capture the aroma of farm-fresh veggies.
                        </Accordion.Body>
                    </Accordion.Item>
                </Accordion>
                <Accordion>
                    <Accordion.Item eventKey="0">
                        <Accordion.Header>What Is Swagath’s Approach To Preparing Food And Caring For Its Clients?</Accordion.Header>
                        <Accordion.Body>
                            Yes, we do offer Swagath restaurant franchise opportunities &nbsp;As a leading
                            private restaurant chain, we seek franchisees with specific financial and
                            intellectual criteria. Our ideal partners are passionate about delivering
                            excellent dining experiences, maintaining high standards, and are committed
                            to both their business’s growth and the Swagath brand’s success.
                        </Accordion.Body>
                    </Accordion.Item>
                    <Accordion.Item eventKey="1">
                        <Accordion.Header>Does Swagath Source Its Ingredients From Local Farmers?</Accordion.Header>
                        <Accordion.Body>
                            At Swagath, we prioritise quality and health, offering Indian cuisine with a
                            modern twist, blending traditional flavours with a fusion of diverse culinary
                            styles.
                        </Accordion.Body>
                    </Accordion.Item>
                </Accordion>
                <Accordion>
                    <Accordion.Item eventKey="0">
                        <Accordion.Header>What Makes Swagath A Leading Private Restaurant In India?</Accordion.Header>
                        <Accordion.Body>
                            For over 23 years, Swagath has been your go-to private restaurant  for authentic
                            coastal and South Indian cuisine. With more than 15 locations across North India,
                            we create a warm and inviting atmosphere where you can enjoy personalized service.
                            Join us for a dining experience that’s not just a meal but a celebration of
                            flavors and traditions crafted just for you.
                        </Accordion.Body>
                    </Accordion.Item>
                </Accordion>

            </div>


            <div className="map-Email">
                <div className="map">
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d6157.146711284472!2d72.82486472688801!3d21.224242987455202!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be04f0031307cbf%3A0x232a62f90413dcaf!2sMUDRA%20THERAPY!5e0!3m2!1sen!2sin!4v1723635785513!5m2!1sen!2sin"
                        allowfullscreen="" loading="lazy"
                        referrerpolicy="no-referrer-when-downgrade"></iframe>
                </div>
                <div className="input">
                    <h2>Ask a question</h2>
                    <input type="text" className="Name" placeholder="Name" />
                    <input type="text" className="Email" placeholder="Email" />
                    <input type="text" className="Number" placeholder="phone Number" />
                    <input type="text" className="Message" placeholder="Your Message" />
                    <button>Send Message</button>

                </div>
            </div>
            {/* </Header> */}
        </>
    );
}

export default Contact;