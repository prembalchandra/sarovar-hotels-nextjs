import StaticHtml from "@/components/Common/StaticHtml";

const html = `<div style="
        min-height:100vh;
        display:flex;
        align-items:center;
        justify-content:center;
    ">

        <button
            type="button"
            class="wedding-popup-open"
        >
            PLAN YOUR WEDDING
        </button>

    </div>



    

    <div class="wedding-popup-overlay" id="weddingPopup">

        <div class="wedding-popup">


            
            <button
                type="button"
                class="wedding-popup-close"
                aria-label="Close popup"
            >
                &times;
            </button>


            

            <div class="wedding-popup-image">

                <img
                    src="/assets/images/wedding-popup-img.jpg"
                    alt="Wedding Hotel"
                >

            </div>


            

            <div class="wedding-popup-content">


                

                <div class="wedding-popup-heading">

                    <span>
                        REQUEST A PROPOSAL
                    </span>

                    <h2>
                        Let's Start Planning<br>
                        Your Dream Wedding
                    </h2>

                    <p>
                        Share your plans for a personalised wedding proposal.
                    </p>

                </div>



                

                <form
                    class="wedding-proposal-form"
                    id="weddingProposalForm"
                >


                    

                    <div class="wedding-form-grid">


                        

                        <div class="wedding-form-group">

                            <input
                                type="text"
                                name="name"
                                placeholder="Your Name"
                                required
                            >

                        </div>


                        

                        <div class="wedding-form-group">

                            <input
                                type="email"
                                name="email"
                                placeholder="Email Address"
                                required
                            >

                        </div>


                        

                        <div class="wedding-form-group">

                            <input
                                type="tel"
                                name="phone"
                                placeholder="Phone Number"
                                required
                            >

                        </div>


                        

                        <div class="wedding-form-group wedding-date-field">

                            <input
                                type="date"
                                name="wedding_date"
                                aria-label="Wedding Date"
                            >

                        </div>


                        

                        <div class="wedding-form-group">

                            <input
                                type="text"
                                name="location"
                                placeholder="Preferred Location"
                            >

                        </div>


                        

                        <div class="wedding-form-group wedding-select-field">

                            <select
                                name="guests"
                                required
                            >

                                <option value="">
                                    Estimated Number of Guests
                                </option>

                                <option value="1-50">
                                    1 - 50
                                </option>

                                <option value="51-100">
                                    51 - 100
                                </option>

                                <option value="101-200">
                                    101 - 200
                                </option>

                                <option value="201-300">
                                    201 - 300
                                </option>

                                <option value="300+">
                                    300+
                                </option>

                            </select>

                        </div>

                    </div>



                    

                    <div class="wedding-form-group wedding-textarea">

                        <textarea
                            name="message"
                            placeholder="Tell Us About Your Wedding"
                        ></textarea>

                    </div>



                    

                    <div class="wedding-submit-area">

                        <button type="submit">
                            SUBMIT REQUEST
                        </button>

                    </div>


                </form>

            </div>

        </div>

    </div>`;

export default function FromSection1() {
  return <StaticHtml html={html} />;
}
