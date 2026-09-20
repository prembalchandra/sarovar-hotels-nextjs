import StaticHtml from "@/components/Common/StaticHtml";

const footerHtml = `<footer class="footer">
        <div class="srcn-container">
            <div class="container">
                <div class="footer-top">
                    <div class="footer-about">
                        <a href="/" class="footer-logo">
                            <img src="/assets/images/logo/footer-logo.png" alt="Sarovar Hotels">
                        </a>
                        <p>
                            Sarovar Hotels Private Limited - India's Leading Hotel Chain
                            150 Hotels in 87 Destinations Across India,
                            Nepal and Africa
                        </p>
                        <div class="footer-social">
                            <div class="footer-social-row">
                                <div class="footer-social-col">
                                    <a href="#" class="footer-social-icon"><i class="fa-brands fa-x-twitter"></i></a>
                                </div>
                                <div class="footer-social-col">
                                    <a href="#" class="footer-social-icon"><i class="fa-brands fa-facebook-f"></i></a>
                                </div>
                                <a href="#" class="footer-social-icon"><i class="fa-brands fa-youtube"></i></a>
                                <div class="footer-social-col">
                                    <a href="#" class="footer-social-icon"><i class="fa-brands fa-linkedin-in"></i></a>
                                </div>
                                <div class="footer-social-col">
                                    <a href="#" class="footer-social-icon"><i class="fa-brands fa-instagram"></i></a>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="footer-links">
                        <div class="footer-column">
                            <div class="footer-header">
                                <h3>About Us</h3>
                            </div>
                            <div class="footer-listing-area">
                                <ul class="footer-list">
                                    <li class="footer-itme"><a href="/our-brands" class="footer-link">Our Brands</a></li>
                                    <li class="footer-itme"><a href="/our-team" class="footer-link">Our Team</a></li>
                                    <li class="footer-itme"><a href="/careers" class="footer-link">Careers</a></li>
                                </ul>
                            </div>
                        </div>
                        <div class="footer-column">
                            <div class="footer-header">
                                <h3>Legal</h3>
                            </div>
                            <div class="footer-listing-area">
                                <ul class="footer-list">
                                    <li class="footer-itme"><a href="/privacy" class="footer-link">Privacy</a></li>
                                    <li class="footer-itme"><a href="/privacy" class="footer-link">Data Act</a></li>
                                </ul>
                            </div>
                        </div>
                        <div class="footer-column">
                            <div class="footer-header">
                                <h3>Media</h3>
                            </div>
                            <div class="footer-listing-area">
                                <ul class="footer-list">
                                    <li class="footer-itme"><a href="/news-room" class="footer-link">News Room</a></li>
                                    <li class="footer-itme"><a href="/media" class="footer-link">Media Queries</a></li>
                                </ul>
                            </div>
                        </div>
                        <div class="footer-column">
                            <div class="footer-header">
                                <h3>Customer Care</h3>
                            </div>
                            <ul class="contact-list">
                                <li>
                                    <i class="fa-solid fa-phone"></i>
                                    <a href="tel:+919886800049">
                                        +91 98 8680 0049
                                    </a>
                                </li>
                                <li>
                                    <i class="fa-regular fa-envelope"></i>
                                    <a href="mailto:reservation@sarovarhotels.com">
                                        reservation@sarovarhotels.com
                                    </a>
                                </li>
                            </ul>
                        </div>
                        <div class="footer-column">
                            <div class="footer-header">
                                <h3>Partner with us</h3>
                            </div>
                            <div class="footer-listing-area">
                                <ul class="footer-list">
                                    <li class="footer-itme"><a href="/partner" class="footer-link">Partner</a></li>
                                </ul>
                            </div>
                        </div>
                        <div class="footer-column">
                            <div class="footer-header">
                                <h3>Are you a travel agent?</h3>
                            </div>
                            <div class="footer-listing-area">
                                <ul class="footer-list">
                                    <li class="footer-itme"><a href="/from" class="footer-link">Travel Agent</a></li>
                                </ul>
                            </div>
                        </div>
                        <div class="footer-column subscribe-column">
                            <div class="footer-header">
                                <h3>Stay Updated</h3>
                            </div>
                            <form>
                                <input type="email" placeholder="Enter your email">
                                <button type="submit">
                                    <i class="fa-regular fa-paper-plane"></i>
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
                <div class="footer-bottom">
                    <div class="copyright">
                        © Sarovar Hotels, 2026. All rights reserved.
                    </div>
                    <div class="footer-bottom-links">
                        <a href="/destinations">Sitemap</a>
                        <span>|</span>
                        <a href="#">
                            Simplotel - Hotel Website Design & Booking Engine
                        </a>
                    </div>
                </div>
            </div>
        </div>
    </footer>`;

export default function Footer() {
  return <StaticHtml html={footerHtml} />;
}
