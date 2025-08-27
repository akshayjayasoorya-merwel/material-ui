/* eslint-disable */
import React from "react";
import PropTypes from "prop-types";
import Link from "next/link";
import makeStyles from "@mui/styles/makeStyles";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";

// @mui/icons-material
import People from "@mui/icons-material/People";
import LocalHospital from "@mui/icons-material/LocalHospital";
import Info from "@mui/icons-material/Info";
import ContactSupport from "@mui/icons-material/ContactSupport";

// core components
import Button from "/components/CustomButtons/Button.js";

import styles from "/styles/jss/nextjs-material-kit-pro/components/headerLinksStyle.js";

const useStyles = makeStyles(styles);

export default function NCBNHeaderLinks(props) {
  const { dropdownHoverColor } = props;
  const classes = useStyles();
  return (
    <List className={classes.list + " " + classes.mlAuto}>
      <ListItem className={classes.listItem}>
        <Button
          href="/"
          className={classes.navLink}
          color="transparent"
        >
          <People className={classes.icons} /> Our Network
        </Button>
      </ListItem>
      <ListItem className={classes.listItem}>
        <Button
          href="/"
          className={classes.navLink}
          color="transparent"
        >
          <Info className={classes.icons} /> About Us
        </Button>
      </ListItem>
      <ListItem className={classes.listItem}>
        <Button
          href="/"
          className={classes.navLink}
          color="transparent"
        >
          <LocalHospital className={classes.icons} /> Cord Blood Transplantation
        </Button>
      </ListItem>
      <ListItem className={classes.listItem}>
        <Button
          href="/"
          className={classes.navLink}
          color="transparent"
        >
          <ContactSupport className={classes.icons} /> Contact Us
        </Button>
      </ListItem>
    </List>
  );
}

NCBNHeaderLinks.defaultProps = {
  hoverColor: "primary",
};

NCBNHeaderLinks.propTypes = {
  dropdownHoverColor: PropTypes.oneOf([
    "dark",
    "primary",
    "info",
    "success",
    "warning",
    "danger",
    "rose",
  ]),
};