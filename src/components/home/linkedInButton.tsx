import IconButton from "@mui/material/IconButton";
import SvgIconLocal from "../resume/svgIconLocal";
import { ICONS } from "@/src/types/types";
import { ENV } from "@/src/constants/environmentConstants";

export default function LinkedInButton() {
  const linkedInUrl = ENV.LINKEDIN.startsWith("http")
    ? ENV.LINKEDIN
    : `https://${ENV.LINKEDIN}`;

  return (
    <a href={linkedInUrl} target="_blank">
      <IconButton
        size="large"
        edge="start"
        color="inherit"
        aria-label="linkedIn"
      >
        <SvgIconLocal
          id={ICONS.LINKEDIN}
          fill="currentColor"
          width={35}
          height={35}
        />
      </IconButton>
    </a>
  );
}
