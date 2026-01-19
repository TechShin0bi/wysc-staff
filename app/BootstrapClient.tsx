"use client";

import { useEffect } from "react";
import "../node_modules/bootstrap/dist/css/bootstrap.min.css";
import "../style/icon/typicons/typicons.css";
import "../style/icon/weather/weathericons.css";
import "../style/css/feather.css";
import "../style/icon/boxicons/boxicons/css/boxicons.min.css";
import "../style/icon/fontawesome/css/all.min.css";
import "../style/icon/fontawesome/css/fontawesome.min.css";
import "../style/icon/ionic/ionicons.css";
import "../style/icon/tabler-icons/webfont/tabler-icons.css";
import "./index.scss";

export default function BootstrapClient() {
  useEffect(() => {
    import("bootstrap/dist/js/bootstrap.bundle.min.js");
  }, []);

  return null;
}