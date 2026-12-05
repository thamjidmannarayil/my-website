import React from "react";
import { motion } from "../../../node_modules/framer-motion/dist/framer-motion";
import GithubIcon from "../../Icons/GithubIcon";
import LinkedinIcon from "../../Icons/LinkedinIcon";
// import InstagramIcon from "../../Icons/InstagramIcon";
import FigmaIcon from "../../Icons/FigmaIcon";
import LinktreeIcon from "../../Icons/LinktreeIcon";

const IconClickableWithAnimation = props => {
  return (
    <motion.div
      whileHover={{
        y: -3,
        transition: { duration: 0.1 },
      }}
      className=""
    >
      <a href={props.href} className="" target={"_blank"} rel="noreferrer">
        <props.Icon className={"w-6 h-6 text-AATextMuted hover:text-AAsecondary fill-current hover:cursor-pointer"} />
      </a>
    </motion.div>
  );
};
export default function SocialMediaEmail(props: { finishedLoading: boolean }) {
  return (
    <>
      <motion.div
        initial={{ y: "100%" }}
        animate={{ y: "0%" }}
        transition={{ y: { delay: props.finishedLoading ? 0 : 11, duration: props.finishedLoading ? 0 : 0.5 } }}
        className="z-10 fixed bottom-0 left-0  hidden lg:flex flex-row px-12 items-center justify-between  "
      >
        <div className="flex flex-col space-y-8 justify-center items-center">
          <div className="flex flex-col justify-center items-center space-y-5">
            {/* Linktree Icon */}
            <IconClickableWithAnimation Icon={LinktreeIcon} href={"https://linktr.ee/thamjidmannarayil"} />
            {/* Github Icon */}
            <IconClickableWithAnimation Icon={GithubIcon} href={"https://github.com/thamjidmannarayil"} />
            {/* Linkedin icon */}
            <IconClickableWithAnimation Icon={LinkedinIcon} href={"https://www.linkedin.com/in/thamjid-mannarayil/"} />
            {/* Figma Icon */}
            <IconClickableWithAnimation Icon={FigmaIcon} href={"https://www.figma.com/@thamjidm"} />
            {/* Instagram Icon */}
            {/* <IconClickableWithAnimation Icon={InstagramIcon} href={"https://www.instagram.com/thamjid_mannarayil/"} /> */}
            {/* Youtube Icon */}
            {/* <IconClickableWithAnimation Icon={YoutubeIcon} href={"https://www.youtube.com/@thamjid_m"} /> */}
          </div>
          <div className="h-28 w-0.5 bg-AATextMuted"></div>
        </div>
      </motion.div>

      {/* // ? Email Address bar               */}
      <motion.div
        initial={{ y: "170%" }}
        animate={{ y: "0%" }}
        // ! change delay from 0 to 11
        transition={{ y: { delay: props.finishedLoading ? 0 : 11, duration: props.finishedLoading ? 0 : 0.5 } }}
        className="z-10 fixed bottom-0 -right-10 hidden lg:flex flex-row items-center justify-between"
      >
        <div className="flex flex-col space-y-32 justify-center items-center">
          {/* Open Email on click */}
          <motion.div
            initial={{ rotate: 90 }}
            whileHover={{
              y: -3,
              transition: { y: { duration: 0.1 }, rotate: { duration: 0 } },
            }}
            className=""
          >
            <a href="mailto:thachuthamjid@gmail.com" target={"_blank"} rel="noreferrer">
              <span className="font-Inter tracking-wider text-AATextMuted hover:text-AAsecondary hover:cursor-pointer">
                thachuthamjid<span className="text-AAAccent font-bold">@</span>gmail<span className="text-AAAccent font-bold">.</span>com
              </span>
            </a>
          </motion.div>

          <div className="h-24 w-0.5 bg-AATextMuted"></div>
        </div>
      </motion.div>
    </>
  );
}
