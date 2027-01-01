"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Download, ArrowRight } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Alert, AlertTitle } from "@/components/ui/alert";
import Script from "next/script";
import { ThemedScreenshot } from "@/components/themed-screenshot";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import Link from "next/link";
import GithubIcon from "@/components/githubicon";
import { useRelease } from "@/components/release-provider";

const faqs = [
  {
    question: "Is Sparkle safe to use?",
    answer:
      "Yes! Sparkle only makes reversible changes. You can create system restore points before applying any tweaks.",
  },
  {
    question: "Which versions of Windows are supported?",
    answer: "Sparkle supports Windows 10 and 11.",
  },
  {
    question: "Can I undo changes made by Sparkle?",
    answer:
      "Yes, all tweaks are reversible. You can either use Sparkle's built-in restore option or a system restore point.",
  },
  {
    question: "Do I need an internet connection to use Sparkle?",
    answer:
      "The auto-updates require an internet connection. Most other features should work offline.",
  },
  {
    question: "How often is Sparkle updated?",
    answer:
      "Sparkle is actively maintained, with new features, versions and bug fixes released regularly. Check GitHub or here for the latest version.",
  },
  {
    question: "What should I do if I encounter an error?",
    answer:
      "Visit our GitHub Issues page to report bugs or join our Discord server for support.",
  },
  {
    question: "Why does Sparkle ask for admin permissions?",
    answer:
      "Admin permissions are required to apply system-level tweaks and optimizations and using/creating restore points.",
  },
  {
    question: "Why am i forced to update sparkle each time i open it?",
    answer:
      "Sparkle automatically checks for updates on launch. If an update is available, it will prompt you to update before continuing. The reason for this is microsoft is changeing windows rapidly and some tweaks may stop working or cause issues if not updated. By enforcing updates, we can ensure users have the best experience and avoid potential bugs from outdated versions.",
  },
  {
    question: "Why am i seeing ads on the website?",
    answer:
      "To keep Sparkle free and open-source, we rely on ad revenue to cover hosting and development costs. We use non-intrusive ads that do not affect your experience on the site. If you find the ads disruptive, consider supporting us on GitHub or sharing Sparkle with friends!",
  },
];

const smoothEase = [0.22, 1, 0.36, 1] as const;

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: smoothEase },
  },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.55,
      ease: smoothEase,
      staggerChildren: 0.08,
    },
  },
};

const fadeInLeft = {
  hidden: { opacity: 0, x: -30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.55, ease: smoothEase },
  },
};

const fadeInRight = {
  hidden: { opacity: 0, x: 30 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.55, ease: smoothEase },
  },
};

export default function Home() {
  const { version, downloads, exeUrl, zipUrl } = useRelease();
  const [searchParams, setSearchParams] = useState<URLSearchParams | null>(
    null,
  );
  const [logoKey, setLogoKey] = useState(0);
  useEffect(() => {
    if (typeof window !== "undefined") {
      setSearchParams(new URLSearchParams(window.location.search));
    }
  }, []);

  function handleDownload(type: "exe" | "zip") {
    if (typeof window !== "undefined") {
      window.open(
        type === "exe" ? exeUrl : zipUrl,
        "_blank",
        "noopener,noreferrer",
      );
    }
  }

  const replayLogoAnimation = () => {
    setLogoKey((prev) => prev + 1);
  };

  const installMethods = [
    {
      label: "PowerShell",
      value: "powershell",
      code: "irm https://getsparkle.net/get | iex",
    },
    {
      label: "Chocolatey",
      value: "chocolatey",
      code: "choco install sparkle",
    },
    {
      label: "Scoop",
      value: "scoop",
      code: `
      scoop bucket add sparkle https://github.com/thedogecraft/sparkle && scoop install sparkle`,
    },
  ];

  return (
    <>
      <Script
        async
        src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1565760898646999"
        crossOrigin="anonymous"
        strategy="beforeInteractive"
      />
      <div className="mt-10 flex min-h-screen flex-col items-center justify-center px-4 py-6 sm:px-6 lg:px-8">
        <div className="flex w-full max-w-5xl flex-col items-center justify-center">
          {searchParams?.get("ref") === "parcoil-sparkle-page" && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: smoothEase }}
              className="mt-4 mb-6 w-full max-w-md"
            >
              <Alert className="text-center">
                <AlertTitle>
                  Hello Parcoil user, Sparkle has moved to getsparkle.net
                </AlertTitle>
              </Alert>
            </motion.div>
          )}
          <motion.img
            key={logoKey}
            initial={{ opacity: 0, scale: 0.5, rotate: -180 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{
              duration: 0.7,
              ease: smoothEase,
            }}
            whileHover={{ scale: 1.1, rotate: 5 }}
            onClick={replayLogoAnimation}
            src="/sparklelogo.png"
            alt="Sparkle Logo"
            className="mb-6 h-20 w-20 sm:h-24 sm:w-24 cursor-pointer"
          />

          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="m-mt-15 mb-4"
          >
            <motion.h1
              variants={fadeInUp}
              transition={{ duration: 0.55, ease: smoothEase }}
              className="mb-4 text-center text-4xl font-medium sm:text-5xl md:text-7xl"
            >
              Take control of your PC.
            </motion.h1>

            <motion.p
              variants={fadeInUp}
              transition={{ duration: 0.55, delay: 0.06, ease: smoothEase }}
              className="text-center text-base text-muted-foreground sm:text-lg"
            >
              Open-Source tool to optimize Windows and boost gaming performance
              <br />
              and enhance privacy.
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="mb-6 flex flex-col items-center space-y-2 text-center sm:flex-row sm:space-y-0 sm:space-x-8 sm:text-left"
          >
            <motion.div
              variants={fadeInUp}
              className="flex items-center space-x-2"
            >
              <p className="text-sm font-medium text-muted-foreground">
                Latest Version{" "}
                <motion.span
                  key={version}
                  initial={{ opacity: 0, scale: 0.5, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ duration: 0.45, ease: smoothEase }}
                  className="font-semibold text-primary"
                >
                  {version || "..."}
                </motion.span>
              </p>
            </motion.div>
            <motion.div
              variants={fadeInUp}
              className="flex items-center space-x-2"
            >
              <p className="text-sm font-medium text-muted-foreground">
                Downloads{" "}
                <motion.span
                  key={downloads}
                  initial={{ opacity: 0, scale: 0.5, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{
                    duration: 0.45,
                    ease: smoothEase,
                    delay: 0.06,
                  }}
                  className="font-semibold text-primary"
                >
                  {downloads || "..."}
                </motion.span>
              </p>
            </motion.div>
          </motion.div>

          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="hidden w-full flex-col justify-center space-y-2 sm:flex sm:w-auto sm:flex-row sm:space-y-0 sm:space-x-4"
          >
            <motion.div
              variants={fadeInUp}
              transition={{ duration: 0.45, delay: 0.12, ease: smoothEase }}
            >
              <a
                href={exeUrl}
                className={`w-full justify-center sm:w-auto ${buttonVariants({ variant: "default" })}`}
              >
                <Download className="mr-2 h-4 w-4" />
                Download for Windows
              </a>
            </motion.div>

            <motion.a
              variants={fadeInUp}
              transition={{ duration: 0.45, delay: 0.12, ease: smoothEase }}
              href="https://github.com/Parcoil/Sparkle"
              className="w-full sm:w-auto"
            >
              <Button
                variant="outline"
                className="w-full justify-center sm:w-auto"
              >
                <GithubIcon className="mr-2 h-4 w-4" />
                View on GitHub
              </Button>
            </motion.a>
          </motion.div>

          {/* <div className="group relative mt-4 hidden w-full sm:mt-6 sm:flex sm:max-w-md">
            <button
              className="flex w-full items-center gap-2 rounded-md bg-muted px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-muted/80"
              onClick={copyCommand}
            >
              <Copy className="h-4 w-4" />
              <span className="font-mono text-sm">
                irm https://getsparkle.net/get | iex
              </span>
            </button>
            <span className="absolute -bottom-5 text-xs text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100">
              Click to copy PowerShell command
            </span>
          </div> */}

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.45, delay: 0.18, ease: smoothEase }}
            className="mt-4 flex flex-col items-center justify-center space-y-2 px-4 text-center sm:hidden"
          >
            <p className="text-sm font-semibold text-primary">
              Please visit this page on a Windows PC to download Sparkle
            </p>
          </motion.div>

          {/* <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3, delay: 0.24 }}
            className="mt-4 text-sm text-muted-foreground select-none"
          >
            CLI Install:
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3, ease: smoothEase }}
          >
            <CodeTabs tabs={installMethods} className="w-sm gap-0 mt-4 z-40!" />
          </motion.div> */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.555, delay: 0.3, ease: smoothEase }}
            className="mt-4"
          >
            <Link
              href="/downloads"
              className="text-muted-foreground text-sm hover:text-primary transition-colors underline"
            >
              View all downloads
            </Link>
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.42, ease: smoothEase }}
            whileHover={{ scale: 1.05 }}
            className="mt-10 w-full max-w-200"
          >
            <ThemedScreenshot
              lightSrc="/pages/sparkle-home-light.png"
              darkSrc="/pages/sparkle-home-dark.png"
              oledSrc="/pages/sparkle-home-oled.png"
              alt="Sparkle app showcase"
              width={1382}
              height={761}
              imageClassName="rounded-none border-0 shadow-none"
            />
          </motion.div>

          <div className="w-full py-12">
            {/* <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={fadeInUp}
                transition={{ duration: 0.35 }}
                className="text-center"
              >
                <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-4xl">
                  Features
                </h2>
                <p className="mx-auto mt-4 max-w-2xl text-base text-muted-foreground sm:text-lg">
                  Powerful Tweaks to optimize your Windows experience
                </p>
              </motion.div>
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={staggerContainer}
                className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
              >
                {features.map((feature, index) => (
                  <motion.div
                    key={feature.title}
                    variants={fadeInUp}
                    transition={{ duration: 0.3, delay: index * 0.06 }}
                  >
                    <Card className="group relative overflow-hidden transition-all duration-300 hover:shadow-lg hover:ring-1 hover:ring-primary/20 h-full flex flex-col">
                      <CardHeader className="pb-3">
                        <motion.div
                          transition={{ duration: 0.3 }}
                          className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-accent/40 text-primary"
                        >
                          <feature.icon
                            className={`h-5 w-5 ${feature.iconColor}`}
                          />
                        </motion.div>
                        <div className="flex items-center gap-2">
                          <CardTitle className="text-base font-semibold">
                            {feature.title}
                          </CardTitle>
                        </div>
                        <CardDescription className="mt-2 text-xs text-muted-foreground">
                          {feature.description}
                        </CardDescription>
                      </CardHeader>
                    </Card>
                  </motion.div>
                ))}
              </motion.div>
              <p className="text-center text-sm font-medium mt-3 mb-3 text-muted-foreground">
                With more features in the app{" "}
              </p>
            </div> */}

            <ins
              className="adsbygoogle"
              style={{ display: "block" }}
              data-ad-client="ca-pub-1565760898646999"
              data-ad-slot="3836598101"
              data-ad-format="auto"
              data-full-width-responsive="true"
            ></ins>
            <Script
              strategy="afterInteractive"
              dangerouslySetInnerHTML={{
                __html: "(adsbygoogle = window.adsbygoogle || []).push({});",
              }}
            />

            <motion.h1
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              variants={fadeInUp}
              transition={{ duration: 0.5555, ease: smoothEase }}
              className="font-bold text-center text-3xl"
            >
              Features
            </motion.h1>
            <motion.section
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              variants={fadeInLeft}
              transition={{ duration: 0.55, ease: smoothEase }}
              className="mx-auto flex max-w-7xl flex-col items-center gap-8 px-4 py-12 sm:px-6 md:flex-row lg:px-8"
            >
              <div className="w-full md:w-1/2">
                <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                  Debloat Windows
                </h1>
                <p className="mt-4 text-base text-muted-foreground sm:text-lg">
                  Using Sparkle's Tweaks page you can debloat windows, remove
                  telemetry and more
                </p>
              </div>
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-80px" }}
                variants={fadeInRight}
                transition={{ duration: 0.55, delay: 0.05, ease: smoothEase }}
                whileHover={{ scale: 1.02 }}
                className="w-full md:w-1/2"
              >
                <ThemedScreenshot
                  lightSrc="/pages/sparkle-tweaks-light.png"
                  darkSrc="/pages/sparkle-tweaks-dark.png"
                  oledSrc="/pages/sparkle-tweaks-oled.png"
                  alt="Tweaks page"
                  className="mr-5"
                />
              </motion.div>
            </motion.section>

            <motion.section
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              variants={fadeInRight}
              transition={{ duration: 0.55, ease: smoothEase }}
              className="mx-auto flex max-w-7xl flex-col items-center gap-8 px-4 py-12 sm:px-6 md:flex-row lg:px-8"
            >
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-80px" }}
                variants={fadeInLeft}
                transition={{ duration: 0.55, delay: 0.05, ease: smoothEase }}
                whileHover={{ scale: 1.02 }}
                className="w-full md:w-1/2"
              >
                <ThemedScreenshot
                  lightSrc="/pages/sparkle-utilities-light.png"
                  darkSrc="/pages/sparkle-utilities-dark.png"
                  oledSrc="/pages/sparkle-utilities-oled.png"
                  alt="Utilities page"
                  className="mr-5"
                />
              </motion.div>
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-80px" }}
                variants={fadeInRight}
                transition={{ duration: 0.55, delay: 0.05, ease: smoothEase }}
                className="w-full md:w-1/2"
              >
                <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                  Useful Utilities
                </h1>
                <p className="mt-4 text-base text-muted-foreground sm:text-lg">
                  Using Sparkle's Utilities page you can run system tools like
                  SFC, Check Disk, and DISM from a simple interface.
                </p>
              </motion.div>
            </motion.section>

            <motion.section
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              variants={fadeInLeft}
              transition={{ duration: 0.55, ease: smoothEase }}
              className="mx-auto flex max-w-7xl flex-col items-center gap-8 px-4 py-12 sm:px-6 md:flex-row lg:px-8"
            >
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-80px" }}
                variants={fadeInLeft}
                transition={{ duration: 0.55, delay: 0.05, ease: smoothEase }}
                className="w-full md:w-1/2"
              >
                <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                  Clean Temporary Files
                </h1>
                <p className="mt-4 text-base text-muted-foreground sm:text-lg">
                  Using Sparkle's Cleaner page you can clean up temporary files,
                  Windows update cache, and logs to free up disk space.
                </p>
              </motion.div>
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-80px" }}
                variants={fadeInRight}
                transition={{ duration: 0.55, delay: 0.05, ease: smoothEase }}
                whileHover={{ scale: 1.02 }}
                className="w-full md:w-1/2"
              >
                <ThemedScreenshot
                  lightSrc="/pages/sparkle-clean-light.png"
                  darkSrc="/pages/sparkle-clean-dark.png"
                  oledSrc="/pages/sparkle-clean-oled.png"
                  alt="Cleaner page"
                  className="mr-5"
                />
              </motion.div>
            </motion.section>

            <motion.section
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              variants={fadeInRight}
              transition={{ duration: 0.55, ease: smoothEase }}
              className="mx-auto flex max-w-7xl flex-col items-center gap-8 px-4 py-12 sm:px-6 md:flex-row lg:px-8"
            >
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-80px" }}
                variants={fadeInLeft}
                transition={{ duration: 0.55, delay: 0.05, ease: smoothEase }}
                whileHover={{ scale: 1.02 }}
                className="w-full md:w-1/2"
              >
                <ThemedScreenshot
                  lightSrc="/pages/sparkle-backup-light.png"
                  darkSrc="/pages/sparkle-backup-dark.png"
                  oledSrc="/pages/sparkle-backup-oled.png"
                  alt="Backup and restore page"
                  className="mr-5"
                />
              </motion.div>
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-80px" }}
                variants={fadeInRight}
                transition={{ duration: 0.55, delay: 0.05, ease: smoothEase }}
                className="w-full md:w-1/2"
              >
                <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                  Restore Your System
                </h1>
                <p className="mt-4 text-base text-muted-foreground sm:text-lg">
                  Using Sparkle's Restore page you can restore your system to a
                  previous state, by either using a system restore point or by
                  reverting applied Tweaks.
                </p>
              </motion.div>
            </motion.section>

            <motion.section
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              variants={fadeInLeft}
              transition={{ duration: 0.55, ease: smoothEase }}
              className="mx-auto flex max-w-7xl flex-col items-center gap-8 px-4 py-12 sm:px-6 md:flex-row lg:px-8"
            >
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-80px" }}
                variants={fadeInLeft}
                transition={{ duration: 0.55, delay: 0.05, ease: smoothEase }}
                className="w-full md:w-1/2"
              >
                <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                  DNS Changer
                </h1>
                <p className="mt-4 text-base text-muted-foreground sm:text-lg">
                  Using Sparkle's DNS Changer page you can change your system's
                  DNS settings to improve browsing speed and security.
                </p>
              </motion.div>
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-80px" }}
                variants={fadeInRight}
                transition={{ duration: 0.55, delay: 0.05, ease: smoothEase }}
                whileHover={{ scale: 1.02 }}
                className="w-full md:w-1/2"
              >
                <ThemedScreenshot
                  lightSrc="/pages/sparkle-dns-light.png"
                  darkSrc="/pages/sparkle-dns-dark.png"
                  oledSrc="/pages/sparkle-dns-oled.png"
                  alt="DNS changer page"
                  className="ml-5"
                />
              </motion.div>
            </motion.section>

            <motion.section
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              variants={fadeInRight}
              transition={{ duration: 0.55, ease: smoothEase }}
              className="mx-auto flex max-w-7xl flex-col items-center gap-8 px-4 py-12 sm:px-6 md:flex-row lg:px-8"
            >
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-80px" }}
                variants={fadeInLeft}
                transition={{ duration: 0.55, delay: 0.05, ease: smoothEase }}
                whileHover={{ scale: 1.02 }}
                className="w-full md:w-1/2"
              >
                <ThemedScreenshot
                  lightSrc="/pages/sparkle-apps-light.png"
                  darkSrc="/pages/sparkle-apps-dark.png"
                  oledSrc="/pages/sparkle-apps-oled.png"
                  alt="Apps installer page"
                  className="mr-5"
                />
              </motion.div>
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-80px" }}
                variants={fadeInRight}
                transition={{ duration: 0.55, delay: 0.05, ease: smoothEase }}
                className="w-full md:w-1/2"
              >
                <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                  Apps Installer
                </h1>
                <p className="mt-4 text-base text-muted-foreground sm:text-lg">
                  Using Sparkle's Apps Installer page you can easily install
                  apps using either Winget or Chocolatey.
                </p>
              </motion.div>
            </motion.section>

            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={fadeInUp}
                transition={{ duration: 0.5555, ease: smoothEase }}
                className="text-center"
              >
                <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-4xl">
                  FAQs
                </h2>
                <p className="mx-auto mt-4 max-w-2xl text-base text-muted-foreground sm:text-lg">
                  Frequently Asked Questions
                </p>
              </motion.div>

              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={staggerContainer}
              >
                <Accordion type="single" className="mt-6 space-y-2" collapsible>
                  {faqs.map((faq, index) => (
                    <motion.div
                      key={faq.question}
                      variants={fadeInUp}
                      transition={{
                        duration: 0.55,
                        delay: index * 0.03,
                        ease: smoothEase,
                      }}
                    >
                      <AccordionItem value={faq.question}>
                        <AccordionTrigger>{faq.question}</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">
                          {faq.answer}
                        </AccordionContent>
                      </AccordionItem>
                    </motion.div>
                  ))}
                </Accordion>
              </motion.div>
            </div>

            <ins
              className="adsbygoogle"
              style={{ display: "block" }}
              data-ad-client="ca-pub-1565760898646999"
              data-ad-slot="3836598101"
              data-ad-format="auto"
              data-full-width-responsive="true"
            ></ins>
            <Script
              strategy="afterInteractive"
              dangerouslySetInnerHTML={{
                __html: "(adsbygoogle = window.adsbygoogle || []).push({});",
              }}
            />

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              className="mt-12 w-full rounded-2xl bg-muted py-12 dark:border dark:border-accent dark:bg-muted/20"
            >
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <motion.div variants={staggerContainer} className="text-center">
                  <motion.h2
                    variants={fadeInUp}
                    className="text-2xl font-bold tracking-tight text-foreground sm:text-4xl"
                  >
                    App Gallery
                  </motion.h2>
                  <motion.p
                    variants={fadeInUp}
                    className="mx-auto mt-4 max-w-2xl text-base text-muted-foreground sm:text-lg"
                  >
                    Install apps quickly with Sparkle to make your Windows
                    experience better
                  </motion.p>
                  <motion.div variants={fadeInUp}>
                    <Button
                      asChild
                      className="mt-6 inline-flex w-full items-center justify-center px-6 py-3 sm:w-auto"
                    >
                      <a href="/apps">
                        Browse Apps{" "}
                        <ArrowRight className="-mr-1 ml-2 h-5 w-5" />
                      </a>
                    </Button>
                  </motion.div>
                </motion.div>
              </div>
            </motion.div>

            <ins
              className="adsbygoogle"
              style={{ display: "block" }}
              data-ad-client="ca-pub-1565760898646999"
              data-ad-slot="3836598101"
              data-ad-format="auto"
              data-full-width-responsive="true"
            ></ins>
            <Script
              strategy="afterInteractive"
              dangerouslySetInnerHTML={{
                __html: "(adsbygoogle = window.adsbygoogle || []).push({});",
              }}
            />
          </div>
        </div>
      </div>
    </>
  );
}
