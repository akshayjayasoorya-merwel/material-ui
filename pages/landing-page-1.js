/*eslint-disable*/
import React from "react";
// nodejs library to set properties for components
import PropTypes from "prop-types";
// nodejs library that concatenates classes
import classNames from "classnames";
import makeStyles from '@mui/styles/makeStyles';
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
// @mui/icons-material
import Favorite from "@mui/icons-material/Favorite";
import Launch from "@mui/icons-material/Launch";
// core components
import Header from "/components/Header/Header.js";
import Footer from "/components/Footer/Footer.js";
import GridContainer from "/components/Grid/GridContainer.js";
import GridItem from "/components/Grid/GridItem.js";
import Button from "/components/CustomButtons/Button.js";
import NCBNHeaderLinks from "/components/Header/NCBNHeaderLinks.js";
import Parallax from "/components/Parallax/Parallax.js";

import landingPageStyle from "/styles/jss/nextjs-material-kit-pro/pages/landingPageStyle.js";

// Sections for this page
import SectionProduct from "/pages-sections/landing-page/SectionProduct.js";

const useStyles = makeStyles(landingPageStyle);

export default function LandingPageOne({ ...rest }) {
  React.useEffect(() => {
    window.scrollTo(0, 0);
    document.body.scrollTop = 0;
  });
  const classes = useStyles();
  return (
    <div>
      <Header
                  color="transparent"
          brand={<img src="/img/National-Cord-Blood-Network_Logo_FNL_new_web.png" alt="NCBN" style={{ height: "80px", margin: "15px 0" }} />}
          links={<NCBNHeaderLinks dropdownHoverColor="default" />}
          fixed
          changeColorOnScroll={{
            height: 300,
            color: "default"
          }}
          style={{
            background: 'linear-gradient(to right, #a7a9ac, #a7a9ac)',
            boxShadow: '0 4px 20px 0 rgba(167, 169, 172, 0.14), 0 7px 12px -5px rgba(167, 169, 172, 0.46)'
          }}
        {...rest}
      />
      <Parallax image="/img/human__embryo.png" filter="dark"> 
        <div className={classes.container}>
          <GridContainer>
            <GridItem xs={12} sm={8} md={8}>
              <h1 className={classes.title}>Save Lives Through Blood Donation</h1>
              <h4>
                Welcome to our Blood Bank Management System. We connect donors with 
                those in need, ensuring a safe and efficient blood supply chain. 
                Every donation counts in saving lives.
              </h4>
              <br />
              <div>
                <Button
                  color="danger"
                  size="lg"
                  href="#donate"
                >
                  <Launch /> Donate Now
                </Button>
                <Button
                  color="white"
                  size="lg"
                  href="#learn-more"
                  style={{ marginLeft: "15px" }}
                >
                  Learn More
                </Button>
              </div>
            </GridItem>
          </GridContainer>
        </div>
      </Parallax>
      <div className={classNames(classes.main, classes.mainRaised)}>
        <div className={classes.container}>
          <SectionProduct />
        </div>
      </div>
      <Footer
        content={
          <div className={classes.container}>
            <GridContainer justifyContent="space-between" style={{ padding: "40px 0" }}>
              {/* About Us Column */}
              <GridItem xs={12} sm={6} md={3}>
                <h3 style={{ color: "#3C4858", marginBottom: "20px", fontWeight: "bold", height: "30px" }}>About Us</h3>
                <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                  <a href="/" style={{ color: "#666", textDecoration: "none", margin: 0, lineHeight: "1" }}>
                    About NCBN
                  </a>
                  <a href="/" style={{ color: "#666", textDecoration: "none", margin: 0, lineHeight: "1" }}>
                    Our Mission
                  </a>
                  <a href="/" style={{ color: "#666", textDecoration: "none", margin: 0, lineHeight: "1" }}>
                    Contact Us
                  </a>
                </div>
              </GridItem>

              {/* Resources Column */}
              <GridItem xs={12} sm={6} md={3}>
                <h3 style={{ color: "#3C4858", marginBottom: "20px", fontWeight: "bold", height: "30px" }}>Resources</h3>
                <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                  <a href="/" style={{ color: "#666", textDecoration: "none", margin: 0, lineHeight: "1" }}>
                    Transplantation Guide
                  </a>
                  <a href="/" style={{ color: "#666", textDecoration: "none", margin: 0, lineHeight: "1" }}>
                    Latest News
                  </a>
                  <a href="/" style={{ color: "#666", textDecoration: "none", margin: 0, lineHeight: "1" }}>
                    FAQs
                  </a>
                </div>
              </GridItem>

              {/* Numbers Column */}
              <GridItem xs={12} sm={6} md={3}>
                <h3 style={{ color: "#3C4858", marginBottom: "20px", fontWeight: "bold", height: "30px" }}>Numbers Don't Lie</h3>
                <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                  <div>
                    <div style={{ fontSize: "24px", fontWeight: "bold", color: "#a7a9ac", lineHeight: "1", marginBottom: "8px" }}>50,000+</div>
                    <div style={{ color: "#666", lineHeight: "1" }}>Cord Blood Units</div>
                  </div>
                  <div>
                    <div style={{ fontSize: "24px", fontWeight: "bold", color: "#a7a9ac", lineHeight: "1", marginBottom: "8px" }}>1,000+</div>
                    <div style={{ color: "#666", lineHeight: "1" }}>Successful Transplants</div>
                  </div>
                </div>
              </GridItem>

              {/* Connect Column */}
              <GridItem xs={12} sm={6} md={3}>
                <h3 style={{ color: "#3C4858", marginBottom: "20px", fontWeight: "bold", height: "30px" }}>Connect With Us</h3>
                <div style={{ display: "flex", flexDirection: "column", gap: "20px", alignItems: "center", textAlign: "center" }}>
                  <div style={{ display: "flex", gap: "25px", justifyContent: "center" }}>
                    <a href="https://twitter.com/NCBN" style={{ color: "#55acee", fontSize: "22px" }}>
                      <i className="fab fa-twitter" />
                    </a>
                    <a href="https://facebook.com/NCBN" style={{ color: "#3b5998", fontSize: "22px" }}>
                      <i className="fab fa-facebook" />
                    </a>
                    <a href="https://instagram.com/NCBN" style={{ color: "#dd4b39", fontSize: "22px" }}>
                      <i className="fab fa-instagram" />
                    </a>
                  </div>
                  <div>
                    <div style={{ color: "#666", fontWeight: "500", marginBottom: "10px" }}>Contact Support:</div>
                    <div style={{ color: "#666" }}>
                      <div style={{ marginBottom: "5px" }}>support@ncbn.org</div>
                      <div>1-800-NCBN-HELP</div>
                    </div>
                  </div>
                </div>
              </GridItem>
            </GridContainer>

            {/* Copyright Section */}
            <hr style={{ margin: "40px 0", borderColor: "#eee" }} />
            <div style={{ textAlign: "center", padding: "20px 0", color: "#666" }}>
              &copy; {1900 + new Date().getYear()}{" "}
              <a href="/" style={{ color: "#a7a9ac", fontWeight: "bold" }}>
                National Cord Blood Network
              </a>{" "}
              - Saving Lives Through Innovation
            </div>
          </div>
        }
      />
    </div>
  );
}
