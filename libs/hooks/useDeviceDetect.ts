import { useEffect, useState } from "react";

type Device = "desktop" | "mobile";

const MOBILE_REGEX =
  /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i;

const useDeviceDetect = (): Device => {
  // The server has no navigator, so the first render is always "desktop"
  const [device, setDevice] = useState<Device>("desktop");

  useEffect(() => {
    setDevice(MOBILE_REGEX.test(navigator.userAgent) ? "mobile" : "desktop");
  }, []);

  return device;
};

export default useDeviceDetect;
