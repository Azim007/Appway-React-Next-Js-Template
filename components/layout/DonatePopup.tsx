
type DonatePopupProps = {
  isOpen: boolean;
  onClose: () => void;
};

export default function DonatePopup({ isOpen, onClose }: DonatePopupProps) {
  if (!isOpen) return null;

  return (
    <div id="donate-popup" className="donate-popup">
        <div className="close-donate" onClick={onClose}><i className="far fa-window-close"></i></div>
        <div className="popup-inner">
            <div className="container">
                <div className="donate-form-area">
                    <h2>Donation Information</h2>
                    <h4>How much would you like to donate:</h4>
                    <form  action="/#" className="donate-form default-form">
                        <ul className="chicklet-list clearfix">
                            <li>
                                <input type="radio" id="donate-amount-1" name="donate-amount" />
                                <label htmlFor="donate-amount-1" data-amount="1000" >$1000</label>
                            </li>
                            <li>
                                <input type="radio" id="donate-amount-2" name="donate-amount" defaultChecked />
                                <label htmlFor="donate-amount-2" data-amount="2000">$2000</label>
                            </li>
                            <li>
                                <input type="radio" id="donate-amount-3" name="donate-amount" />
                                <label htmlFor="donate-amount-3" data-amount="3000">$3000</label>
                            </li>
                            <li>
                                <input type="radio" id="donate-amount-4" name="donate-amount" />
                                <label htmlFor="donate-amount-4" data-amount="4000">$4000</label>
                            </li>
                            <li>
                                <input type="radio" id="donate-amount-5" name="donate-amount" />
                                <label htmlFor="donate-amount-5" data-amount="5000">$5000</label>
                            </li>
                            <li className="other-amount">

                                <div className="input-container" data-message="Every dollar you donate helps end hunger.">
                                    <span>Or</span><input type="text" id="other-amount" placeholder="Other Amount"  />
                                </div>
                            </li>
                        </ul>
                        <h3>Donor Information</h3>
                        <div className="form-bg">
                            <div className="row clearfix">
                                <div className="col-lg-6 col-md-6 col-sm-12">           
                                    <div className="form-group">
                                        <p>Your Name*</p>
                                        <input type="text" name="fname" />
                                    </div>
                                </div>
                                <div className="col-lg-6 col-md-6 col-sm-12">
                                    <div className="form-group">
                                        <p>Email*</p>
                                        <input type="text" name="fname" />
                                    </div>
                                </div>
                                <div className="col-lg-6 col-md-6 col-sm-12">
                                    <div className="form-group">
                                        <p>Address*</p>
                                        <input type="text" name="fname" />
                                    </div>
                                </div>
                                <div className="col-lg-6 col-md-6 col-sm-12">
                                    <div className="form-group">
                                        <p>Phn Num*</p>
                                        <input type="text" name="fname" />
                                    </div>
                                </div>
                            </div>
                        </div>
                        <ul className="payment-option">
                            <li>
                                <h4>Choose your payment method:</h4>
                            </li>
                            <li>
                                <div className="checkbox">
                                    <label>
                                        <input name="pay-us" type="checkbox"/>
                                        <span>Paypal</span>
                                    </label>
                                </div>
                            </li>
                            <li>
                               <div className="checkbox">
                                    <label>
                                        <input name="pay-us" type="checkbox"/>
                                        <span>Offline Donation</span>
                                    </label>
                                </div> 
                            </li>
                            <li>
                                <div className="checkbox">
                                    <label>
                                        <input name="pay-us" type="checkbox"/>
                                        <span>Credit Card</span>
                                    </label>
                                </div>
                            </li>
                            <li>
                                <div className="checkbox">
                                    <label>
                                        <input name="pay-us" type="checkbox"/>
                                        <span>Debit Card</span>
                                    </label>
                                </div>
                            </li>
                        </ul>
                        <div className="center"><button className="theme-btn-two" type="submit">Donate Now</button></div>
                    </form>
                </div>
            </div>
        </div>
    </div>
  );
}
