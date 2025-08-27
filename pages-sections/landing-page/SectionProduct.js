import React from "react";
import makeStyles from "@mui/styles/makeStyles";

// @mui/icons-material
import LocalHospital from "@mui/icons-material/LocalHospital";
import Security from "@mui/icons-material/Security";
import Science from "@mui/icons-material/Science";
// core components
import GridContainer from "/components/Grid/GridContainer.js";
import GridItem from "/components/Grid/GridItem.js";
import InfoArea from "/components/InfoArea/InfoArea.js";

import productStyle from "/styles/jss/nextjs-material-kit-pro/pages/landingPageSections/productStyle.js";

const useStyles = makeStyles(productStyle);

export default function SectionProduct() {
  const classes = useStyles();
  return (
    <div className={classes.section}>
      <GridContainer justifyContent="center">
        <GridItem xs={12} sm={8} md={8}>
          <h2 className={classes.title}>Our Cord Blood Banking Services</h2>
          <h5 className={classes.description}>
            The National Cord Blood Network provides state-of-the-art cord blood banking 
            services with the highest standards of quality and security. Our network 
            connects hospitals, research institutions, and families to advance cord blood 
            research and treatment possibilities.
          </h5>
        </GridItem>
      </GridContainer>
      <div>
        <GridContainer>
          <GridItem xs={12} sm={4} md={4}>
            <InfoArea
              title="Advanced Collection & Storage"
              description="Our network utilizes cutting-edge technology for cord blood collection and cryogenic storage, ensuring the highest quality preservation of stem cells for future medical use."
              icon={Science}
              iconColor="info"
              vertical
            />
          </GridItem>
          <GridItem xs={12} sm={4} md={4}>
            <InfoArea
              title="Quality Assurance"
              description="We maintain rigorous quality control standards and are accredited by leading international organizations. Each unit is carefully tested and documented to ensure maximum viability."
              icon={Security}
              iconColor="success"
              vertical
            />
          </GridItem>
          <GridItem xs={12} sm={4} md={4}>
            <InfoArea
              title="Medical Support"
              description="Our network of medical professionals provides comprehensive support throughout the banking process, from collection to potential future treatments and transplantation needs."
              icon={LocalHospital}
              iconColor="primary"
              vertical
            />
          </GridItem>
        </GridContainer>
      </div>
    </div>
  );
}