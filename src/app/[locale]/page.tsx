import Image from "next/image";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";

// Components
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  ArrowRight,
  Mail,
  MapPin,
  Briefcase,
  Calendar,
  Star,
  Code2,
  Monitor,
  Users,
  CheckCircle,
  Layout,
} from "lucide-react";

import { FaGithub } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";

// Data
import {
  skillsData,
  projectsData,
  experiencesData,
  testimonialsData,
} from "@/data/homeData";
import ExperienceCard from "@/components/ExperienceCard";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "home" });

  return {
    title: `${t("name")} - ${t("role")}`,
    description: t("description"),
    alternates: {
      canonical: `/${locale}`,
      languages: {
        en: "/en",
        fa: "/fa",
      },
    },
  };
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "home" });
  const isRTL = locale === "fa";

  return (
    <div className={`min-h-screen ${isRTL ? "rtl" : "ltr"}`}>
      {/* Hero Section */}
      <section className="relative min-h-[100vh] flex items-center justify-center overflow-hidden bg-[url('/images/hanieh.png')] bg-cover bg-fixed bg-center bg-no-repeat">
        {/* هاله مشکی روی عکس */}
        <div className="absolute inset-0 bg-black/60" />
        {/* Animated Background */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-1/4 -left-24 w-96 h-96 bg-blue-100 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-1/4 -right-24 w-96 h-96 bg-gray-100 rounded-full blur-3xl animate-pulse delay-1000" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-purple-50 rounded-full blur-3xl" />
        </div>

        <div className="container px-4 md:px-6 mx-auto relative z-10 ">
          <div className="flex flex-col items-center text-center space-y-8 max-w-4xl mx-auto">
            {/* Avatar */}

            {/* Text */}
            <div className="space-y-4">
              <p className="text-xl md:text-2xl text-white">{t("greeting")}</p>
              <h1 className="text-5xl md:text-4xl lg:text-5xl font-bold tracking-tight text-blue-300">
                {t("name")}
              </h1>
              <span className="block text-blue-400 text-5xl md:text-4xl lg:text-5xl font-bold">
                {t("role")}
              </span>
              <p className="text-xl md:text-2xl text-white max-w-2xl mx-auto leading-relaxed pt-5">
                {t("description")}
              </p>
            </div>

            {/* Buttons */}
            <div className="flex flex-wrap items-center justify-center gap-4 pt-7">
              <Button
                size="lg"
                asChild
                className="group bg-white hover:bg-transparent text-blue-600"
              >
                <Link href={`/${locale}/projects`}>
                  {t("viewWork")}
                  <ArrowRight
                    className={`ml-2 h-4 w-4 transition-transform group-hover:translate-x-1 ${
                      isRTL ? "rotate-180 group-hover:-translate-x-1" : ""
                    }`}
                  />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                asChild
                className="border-white bg-transparent text-white hover:bg-blue-50 hover:text-blue-600"
              >
                <a href="/resume/hanieh-resume.pdf" download>
                  {t("downloadCV")}
                </a>
              </Button>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-4 pt-4">
              <Link
                href="https://github.com"
                target="_blank"
                className="p-2 rounded-full hover:bg-white transition-colors text-white hover:text-blue-600"
              >
                <FaGithub className="h-7 w-7" />
              </Link>
              <Link
                href="https://linkedin.com"
                target="_blank"
                className="p-2 rounded-full hover:bg-white transition-colors text-white hover:text-blue-600"
              >
                <FaLinkedin className="h-7 w-7" />
              </Link>
              <Link
                href="mailto:hello@frontend.dev"
                className="p-2 rounded-full hover:bg-white transition-colors text-white hover:text-blue-600"
              >
                <Mail className="h-7 w-7" />
              </Link>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 rounded-full border-2 border-gray-300 flex items-start justify-center p-1">
            <div className="w-1.5 h-3 bg-blue-600 rounded-full animate-pulse" />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 md:py-28 bg-gray-50">
        <div className="container px-4 md:px-6 mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
            <div className="space-y-6">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-2 text-gray-900">
                  {t("aboutMe")}
                </h2>
                <div className="w-20 h-1 bg-blue-600 rounded" />
              </div>
              <p className="text-gray-600 text-lg leading-relaxed">
                {t("aboutText")}
              </p>
              <Button
                asChild
                className="group bg-blue-600 text-white hover:bg-blue-700 shadow-md shadow-blue-200 transition-all duration-300 hover:-translate-y-0.5"
              >
                <Link href={`/${locale}/about`}>
                  {t("moreAboutMe")}
                  <ArrowRight
                    className={`ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 ${
                      isRTL ? "rotate-180 group-hover:-translate-x-1" : ""
                    }`}
                  />
                </Link>
              </Button>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="group p-6 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-blue-50 mb-5 group-hover:bg-blue-100 transition-colors">
                  <Code2 className="h-6 w-6 text-blue-600" />
                </div>

                <h3 className="text-3xl font-bold text-gray-900 mb-1">+3</h3>

                <p className="text-sm text-gray-500">سال تجربه کاری</p>
              </div>

              <div className="group p-6 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-blue-50 mb-5 group-hover:bg-blue-100 transition-colors">
                  <Monitor className="h-6 w-6 text-blue-600" />
                </div>

                <h3 className="text-3xl font-bold text-gray-900 mb-1">+50</h3>

                <p className="text-sm text-gray-500">پروژه</p>
              </div>

              <div className="group p-6 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-blue-50 mb-5 group-hover:bg-blue-100 transition-colors">
                  <Users className="h-6 w-6 text-blue-600" />
                </div>

                <h3 className="text-3xl font-bold text-gray-900 mb-1">+30</h3>

                <p className="text-sm text-gray-500">مشتری راضی</p>
              </div>

              <div className="group p-6 bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-blue-50 mb-5 group-hover:bg-blue-100 transition-colors">
                  <CheckCircle className="h-6 w-6 text-blue-600" />
                </div>

                <h3 className="text-3xl font-bold text-gray-900 mb-1">100%</h3>

                <p className="text-sm text-gray-500">رضایت مشتریان</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 md:py-28">
        <div className="container px-4 md:px-6 mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
              {t("mySkills")}
            </h2>

            <div className="w-20 h-1 bg-blue-600 rounded mx-auto" />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-5 max-w-5xl mx-auto">
            {skillsData.map((skill) => (
              <div
                key={skill.name}
                className="
            group
            p-6
            bg-white
            rounded-2xl
            border
            border-gray-100
            shadow-sm
            hover:shadow-xl
            hover:-translate-y-1
            hover:border-blue-200
            transition-all
            duration-300
            text-center
          "
              >
                {/* Icon */}
                <div
                  className="
              mx-auto
              mb-5
              flex
              items-center
              justify-center
              w-14
              h-14
              rounded-xl
              bg-blue-50
              text-blue-600
              font-bold
              text-lg
              group-hover:bg-blue-100
              transition-colors
            "
                >
                  {skill.icon}
                </div>

                {/* Title */}
                <h3
                  className="
            font-semibold
            text-gray-900
            mb-2
          "
                >
                  {skill.name}
                </h3>

                {/* Accent */}
                <div
                  className="
            w-8
            h-1
            bg-blue-600
            rounded-full
            mx-auto
            mb-3
          "
                />

                {/* Description */}
                <p
                  className="
            text-xs
            text-gray-500
          "
                >
                  {skill.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section id="projects" className="py-20 md:py-28 bg-gray-50">
        <div className="container px-4 md:px-6 mx-auto">
          <div className="flex items-center justify-between mb-12 max-w-5xl mx-auto">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-2 text-gray-900">
                {t("featuredProjects")}
              </h2>
              <div className="w-20 h-1 bg-blue-600 rounded" />
            </div>
            <Button
              variant="ghost"
              asChild
              className="group text-blue-600 hover:text-blue-700 hover:bg-blue-50"
            >
              <Link href={`/${locale}/projects`}>
                {t("viewAllProjects")}
                <ArrowRight
                  className={`ml-2 h-4 w-4 transition-transform group-hover:translate-x-1 ${
                    isRTL ? "rotate-180 group-hover:-translate-x-1" : ""
                  }`}
                />
              </Link>
            </Button>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {projectsData.map((project, index) => (
              <Card
                key={index}
                className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-200 hover:border-blue-300"
              >
                <CardHeader>
                  <div className="h-40 bg-gradient-to-br from-blue-50 to-gray-50 rounded-lg flex items-center justify-center">
                    <Layout className="h-12 w-12 text-blue-400" />
                  </div>
                </CardHeader>
                <CardContent>
                  <CardTitle className="text-xl mb-2 group-hover:text-blue-600 transition-colors text-gray-900">
                    {project.title}
                  </CardTitle>
                  <p className="text-sm text-white mb-3">{project.tech}</p>
                  <Button
                    variant="outline"
                    size="sm"
                    asChild
                    className="border-blue-600 text-blue-600 hover:bg-blue-50"
                  >
                    <Link href={`/${locale}/projects/${project.slug}`}>
                      {t("viewWork")}
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="py-20 md:py-28 bg-[url('/images/bg-exp.png')] bg-cover bg-fixed bg-center bg-no-repeat">
        <div className="container px-4 md:px-6 mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
              {t("experience")}
            </h2>
            <div className="w-20 h-1 bg-blue-600 rounded mx-auto" />
          </div>

          <div
            className="
    grid
    grid-cols-1
    lg:grid-cols-2
    gap-6
    max-w-6xl
    mx-auto
  "
          >
            {experiencesData.map((exp, index) => (
              <ExperienceCard key={index} experience={exp} />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-20 md:py-28 bg-gray-50">
        <div className="container px-4 md:px-6 mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
              {t("whatClientsSay")}
            </h2>
            <div className="w-20 h-1 bg-blue-600 rounded mx-auto" />
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {testimonialsData.map((testimonial, index) => (
              <Card
                key={index}
                className="hover:shadow-md transition-shadow border border-gray-200 hover:border-blue-300"
              >
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <Avatar className="h-12 w-12 border-2 border-blue-200">
                      <AvatarFallback className="bg-blue-100 text-blue-700 font-semibold">
                        {testimonial.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="flex gap-0.5 text-yellow-400 mb-1">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="h-4 w-4 fill-current" />
                        ))}
                      </div>
                      <p className="text-sm text-gray-600 italic">
                        {testimonial.text}
                      </p>
                      <p className="font-semibold mt-2 text-gray-900">
                        {testimonial.name}
                      </p>
                      <p className="text-sm text-white">{testimonial.role}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="py-20 md:py-28">
        <div className="container px-4 md:px-6 mx-auto">
          <div className="max-w-3xl mx-auto text-center bg-gradient-to-br from-blue-50 to-gray-50 rounded-2xl p-8 md:p-12 border border-blue-200">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
              {t("letsWork")}
            </h2>
            <p className="text-lg text-gray-600 mb-8 max-w-md mx-auto">
              {t("letsWorkText")}
            </p>
            <Button
              size="lg"
              asChild
              className="bg-blue-600 hover:bg-blue-700 text-white"
            >
              <Link href={`/${locale}/contact`}>{t("contact")}</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 py-8 bg-white">
        <div className="container px-4 md:px-6 mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-white">
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                <span>hello@frontend.dev</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4" />
                <span>Tehran, Iran</span>
              </div>
            </div>
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <Briefcase className="h-4 w-4" />
                <span>
                  {t("availability")}: {t("openToWork")}
                </span>
              </div>
              <Link
                href="https://linkedin.com"
                target="_blank"
                className="hover:text-blue-600 transition-colors"
              >
                <FaLinkedin className="h-4 w-4" />
              </Link>
              <Link
                href="https://github.com"
                target="_blank"
                className="hover:text-blue-600 transition-colors"
              >
                <FaGithub className="h-4 w-4" />
              </Link>
            </div>
          </div>
          <div className="text-center text-sm text-white mt-4 pt-4 border-t border-gray-200">
            <p>
              © 2024 {t("name")}. {t("copyright")}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
