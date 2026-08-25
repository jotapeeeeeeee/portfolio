import React, {useContext} from "react";
import "./Contact.scss";
import SocialMedia from "../../components/socialMedia/SocialMedia";
import {illustration, contactInfo} from "../../portfolio";
import {Fade} from "react-reveal";
import email from "../../assets/lottie/email";
import DisplayLottie from "../../components/displayLottie/DisplayLottie";
import StyleContext from "../../contexts/StyleContext";

export default function Contact() {
  const {isDark} = useContext(StyleContext);
  return (
    <Fade bottom duration={1000} distance="20px">
      <div className="main contact-margin-top" id="contact">
        <div className="contact-div-main">
          <div className="contact-header">
            <h1 className="heading contact-title">{contactInfo.title}</h1>
            <p
              className={
                isDark
                  ? "dark-mode contact-subtitle"
                  : "subTitle contact-subtitle"
              }
            >
              {contactInfo.subtitle}
            </p>
            <div
              className={
                isDark ? "dark-mode contact-text-div" : "contact-text-div"
              }
            >
              <div className="contact-details-location">
                <div className="contact-details">
                  {contactInfo.number && (
                    <div className="contact-detail-row">
                      <span className="contact-detail-label">Teléfono:</span>
                      <a
                        className="contact-detail"
                        href={"tel:" + contactInfo.number}
                      >
                        {contactInfo.number}
                      </a>
                    </div>
                  )}
                  <div className="contact-detail-row">
                    <span className="contact-detail-label">Gmail:</span>
                    <a
                      className="contact-detail-email"
                      href={"mailto:" + contactInfo.email_address}
                    >
                      {contactInfo.email_address}
                    </a>
                  </div>
                </div>
                <div className="remote-location">
                  <i className="fas fa-map-marker-alt"></i>
                  <span>Remote</span>
                </div>
              </div>
              <SocialMedia />
            </div>
          </div>
          <div className="contact-image-div">
            <div className="contact-message-image">
              {illustration.animated ? (
                <DisplayLottie animationData={email} />
              ) : (
                <img
                  alt="Mensaje de contacto"
                  src={require("../../assets/images/contactMailDark.svg")}
                ></img>
              )}
            </div>
            <img
              className="contact-profile-image"
              alt="Juan Pablo Toledo"
              src={require("../../assets/images/profilePhoto.jpeg")}
            />
          </div>
        </div>
      </div>
    </Fade>
  );
}
