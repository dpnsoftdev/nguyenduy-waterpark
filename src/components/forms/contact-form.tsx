"use client";

import { motion } from "framer-motion";
import { Phone, Mail, User, MessageSquare, Send, CheckCircle } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Section } from "@/components/layout/section";
import { mainServices } from "@/data/services";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { slideInLeft, slideInRight, staggerContainer, staggerItem } from "@/utils/animations";
import { ContactFormData } from "@/types/global";

export function ContactForm() {
  const { elementRef, isVisible } = useScrollAnimation({ threshold: 0.2 });
  const [formData, setFormData] = useState<ContactFormData>({
    fullName: "",
    phone: "",
    email: "",
    service: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 2000));

    setIsSubmitting(false);
    setIsSubmitted(true);

    // Reset form after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        fullName: "",
        phone: "",
        email: "",
        service: "",
        message: "",
      });
    }, 3000);
  };

  return (
    <Section
      ref={elementRef}
      padding="xl"
      background="muted"
      className="relative overflow-hidden rounded-2xl"
    >
      {/* Background Elements */}
      <div className="absolute left-0 top-0 h-full w-1/3 bg-gradient-to-r from-teal-50 to-transparent opacity-60" />
      <div className="absolute bottom-0 right-0 h-2/3 w-1/4 bg-gradient-to-l from-cyan-50 to-transparent opacity-60" />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate={isVisible ? "visible" : "hidden"}
        className="relative z-10"
      >
        <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Form Header & Info */}
          <motion.div variants={slideInLeft} className="space-y-8">
            <div className="space-y-6">
              <div className="inline-flex items-center rounded-full bg-teal-100 px-4 py-2 text-sm font-semibold text-teal-800">
                <MessageSquare className="mr-2 h-4 w-4" />
                Liên hệ với chúng tôi
              </div>

              <h2 className="text-3xl font-bold leading-tight text-gray-900 sm:text-4xl lg:text-5xl">
                Nhận{" "}
                <span className="relative text-teal-600">
                  Tư Vấn
                  <svg
                    className="absolute -bottom-2 left-0 h-2 w-full text-teal-200"
                    viewBox="0 0 200 8"
                    fill="currentColor"
                  >
                    <path d="M0,6 Q100,0 200,6 L200,8 L0,8 Z" />
                  </svg>
                </span>{" "}
                Miễn Phí
              </h2>

              <p className="text-lg leading-relaxed text-gray-600">
                Điền thông tin bên dưới, chúng tôi sẽ liên hệ tư vấn chi tiết và cung cấp báo giá
                phù hợp nhất cho dự án của bạn.
              </p>
            </div>

            {/* Contact Benefits */}
            <div className="space-y-4">
              <div className="flex items-center space-x-4 rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-teal-100">
                  <CheckCircle className="h-6 w-6 text-teal-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Tư vấn miễn phí 100%</h4>
                  <p className="text-sm text-gray-600">Không thu phí tư vấn và báo giá</p>
                </div>
              </div>

              <div className="flex items-center space-x-4 rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-blue-100">
                  <Phone className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Phản hồi nhanh chóng</h4>
                  <p className="text-sm text-gray-600">Liên hệ lại trong vòng 30 phút</p>
                </div>
              </div>

              <div className="flex items-center space-x-4 rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
                <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-lg bg-purple-100">
                  <User className="h-6 w-6 text-purple-600" />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">Chuyên gia tư vấn</h4>
                  <p className="text-sm text-gray-600">Đội ngũ kỹ sư giàu kinh nghiệm</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div variants={slideInRight}>
            <Card className="border-0 bg-white shadow-2xl">
              <CardHeader className="pb-6">
                <CardTitle className="text-2xl font-bold text-gray-900">
                  Gửi thông tin liên hệ
                </CardTitle>
                <CardDescription className="text-gray-600">
                  Chúng tôi sẽ liên hệ lại trong thời gian sớm nhất
                </CardDescription>
              </CardHeader>

              <CardContent>
                {!isSubmitted ? (
                  <motion.form
                    variants={staggerContainer}
                    initial="hidden"
                    animate="visible"
                    onSubmit={handleSubmit}
                    className="space-y-6"
                  >
                    {/* Full Name */}
                    <motion.div variants={staggerItem} className="space-y-2">
                      <Label htmlFor="fullName" className="text-sm font-semibold text-gray-700">
                        Họ và tên *
                      </Label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 transform text-gray-400" />
                        <Input
                          id="fullName"
                          name="fullName"
                          type="text"
                          placeholder="Nhập họ và tên của bạn"
                          value={formData.fullName}
                          onChange={handleInputChange}
                          required
                          className="h-12 rounded-xl border-2 border-gray-200 pl-11 focus:border-teal-500"
                        />
                      </div>
                    </motion.div>

                    {/* Phone & Email */}
                    <div className="grid gap-4 sm:grid-cols-2">
                      <motion.div variants={staggerItem} className="space-y-2">
                        <Label htmlFor="phone" className="text-sm font-semibold text-gray-700">
                          Số điện thoại *
                        </Label>
                        <div className="relative">
                          <Phone className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 transform text-gray-400" />
                          <Input
                            id="phone"
                            name="phone"
                            type="tel"
                            placeholder="0987 654 321"
                            value={formData.phone}
                            onChange={handleInputChange}
                            required
                            className="h-12 rounded-xl border-2 border-gray-200 pl-11 focus:border-teal-500"
                          />
                        </div>
                      </motion.div>

                      <motion.div variants={staggerItem} className="space-y-2">
                        <Label htmlFor="email" className="text-sm font-semibold text-gray-700">
                          Email
                        </Label>
                        <div className="relative">
                          <Mail className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 transform text-gray-400" />
                          <Input
                            id="email"
                            name="email"
                            type="email"
                            placeholder="example@gmail.com"
                            value={formData.email}
                            onChange={handleInputChange}
                            className="h-12 rounded-xl border-2 border-gray-200 pl-11 focus:border-teal-500"
                          />
                        </div>
                      </motion.div>
                    </div>

                    {/* Service Selection */}
                    <motion.div variants={staggerItem} className="space-y-2">
                      <Label htmlFor="service" className="text-sm font-semibold text-gray-700">
                        Dịch vụ quan tâm
                      </Label>
                      <select
                        id="service"
                        name="service"
                        value={formData.service}
                        onChange={handleInputChange}
                        className="h-12 w-full rounded-xl border-2 border-gray-200 bg-white px-4 text-gray-900 focus:border-teal-500 focus:outline-none focus:ring-0"
                      >
                        <option value="">Chọn dịch vụ</option>
                        {mainServices.map((service) => (
                          <option key={service.id} value={service.id}>
                            {service.title}
                          </option>
                        ))}
                        <option value="other">Dịch vụ khác</option>
                      </select>
                    </motion.div>

                    {/* Message */}
                    <motion.div variants={staggerItem} className="space-y-2">
                      <Label htmlFor="message" className="text-sm font-semibold text-gray-700">
                        Nội dung
                      </Label>
                      <div className="relative">
                        <MessageSquare className="absolute left-3 top-4 h-5 w-5 text-gray-400" />
                        <Textarea
                          id="message"
                          name="message"
                          placeholder="Mô tả chi tiết về dự án của bạn..."
                          value={formData.message}
                          onChange={handleInputChange}
                          rows={4}
                          className="resize-none rounded-xl border-2 border-gray-200 pl-11 focus:border-teal-500"
                        />
                      </div>
                    </motion.div>

                    {/* Submit Button */}
                    <motion.div variants={staggerItem}>
                      <Button
                        type="submit"
                        size="lg"
                        disabled={isSubmitting}
                        className="h-14 w-full rounded-xl bg-teal-600 text-lg font-semibold text-white hover:bg-teal-700"
                      >
                        {isSubmitting ? (
                          <>
                            <div className="mr-2 h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
                            Đang gửi...
                          </>
                        ) : (
                          <>
                            <Send className="mr-2 h-5 w-5" />
                            Gửi thông tin
                          </>
                        )}
                      </Button>
                    </motion.div>

                    {/* Privacy Note */}
                    <motion.p variants={staggerItem} className="text-center text-xs text-gray-500">
                      Thông tin của bạn sẽ được bảo mật tuyệt đối và chỉ dùng để tư vấn dự án.
                    </motion.p>
                  </motion.form>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="space-y-4 py-12 text-center"
                  >
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
                      <CheckCircle className="h-8 w-8 text-green-600" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900">Gửi thành công!</h3>
                    <p className="text-gray-600">
                      Cảm ơn bạn đã liên hệ. Chúng tôi sẽ phản hồi trong thời gian sớm nhất.
                    </p>
                  </motion.div>
                )}
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </motion.div>
    </Section>
  );
}
