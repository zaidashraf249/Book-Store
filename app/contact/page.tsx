"use client"

import type React from "react"

import { useState } from "react"
import { Navigation } from "@/components/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Mail, MessageSquare, Clock, MapPin } from "lucide-react"
import { motion } from "framer-motion"

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission here
    console.log("Form submitted:", formData)
    // Reset form
    setFormData({ name: "", email: "", subject: "", message: "" })
    alert("Thank you for your message! We'll get back to you soon.")
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  }

  return (
    <motion.div className="min-h-screen bg-background" initial="hidden" animate="visible" variants={containerVariants}>
      <Navigation />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Hero Section */}
        <motion.div className="text-center mb-16" variants={itemVariants}>
          <h1 className="text-4xl font-bold text-balance mb-6 text-foreground">Get in Touch</h1>
          <p className="text-lg text-muted-foreground text-pretty leading-relaxed max-w-3xl mx-auto">
            Have questions about World of Books Explorer? We'd love to hear from you. Send us a message and we'll
            respond as soon as possible.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Information */}
          <motion.div className="space-y-6" variants={itemVariants}>
            {[
              { icon: Mail, title: "Email Us", info: "support@worldofbooksexplorer.com" },
              { icon: MessageSquare, title: "Live Chat", info: "Available Monday to Friday" },
              { icon: Clock, title: "Response Time", info: "Usually within 24 hours" },
              { icon: MapPin, title: "Location", info: "Global - Remote Team" },
            ].map((contact, index) => {
              const Icon = contact.icon
              return (
                <Card
                  key={contact.title}
                  className="rounded-2xl border-2 shadow-md hover:shadow-lg transition-all duration-300"
                >
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="p-3 rounded-xl bg-primary/10">
                        <Icon className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-bold mb-1 text-foreground">{contact.title}</h3>
                        <p className="text-muted-foreground text-sm">{contact.info}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </motion.div>

          {/* Contact Form */}
          <motion.div className="lg:col-span-2" variants={itemVariants}>
            <Card className="rounded-2xl border-2 shadow-md">
              <CardHeader>
                <CardTitle className="text-2xl font-bold text-foreground">Send us a Message</CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="name" className="block text-sm font-bold mb-2 text-foreground">
                        Name *
                      </label>
                      <Input
                        id="name"
                        name="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Your full name"
                        className="rounded-2xl border-2 focus:border-primary"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-bold mb-2 text-foreground">
                        Email *
                      </label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="your.email@example.com"
                        className="rounded-2xl border-2 focus:border-primary"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-sm font-bold mb-2 text-foreground">
                      Subject *
                    </label>
                    <Input
                      id="subject"
                      name="subject"
                      type="text"
                      required
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="What is this regarding?"
                      className="rounded-2xl border-2 focus:border-primary"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-bold mb-2 text-foreground">
                      Message *
                    </label>
                    <Textarea
                      id="message"
                      name="message"
                      required
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell us more about your question or feedback..."
                      rows={6}
                      className="rounded-2xl border-2 focus:border-primary"
                    />
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    className="w-full md:w-auto rounded-2xl shadow-md hover:shadow-lg transition-all duration-300"
                  >
                    Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* FAQ Section */}
        <motion.div className="mt-16" variants={itemVariants}>
          <h2 className="text-2xl font-bold text-center mb-8 text-foreground">Frequently Asked Questions</h2>
          <motion.div className="grid grid-cols-1 md:grid-cols-2 gap-6" variants={containerVariants}>
            {[
              {
                question: "How often is the data updated?",
                answer:
                  "Our system continuously scrapes data from World of Books to ensure you have access to the most current book information, pricing, and availability.",
              },
              {
                question: "Can I purchase books through this platform?",
                answer:
                  "This is a data exploration platform. For purchases, you'll be directed to the official World of Books website where you can complete your transaction.",
              },
              {
                question: "Is the platform free to use?",
                answer:
                  "Yes, World of Books Explorer is completely free to use. Browse categories, view product details, and explore the entire catalog at no cost.",
              },
              {
                question: "How accurate is the book information?",
                answer:
                  "All information is sourced directly from World of Books using automated scraping technology, ensuring high accuracy and real-time updates.",
              },
            ].map((faq, index) => (
              <motion.div key={faq.question} variants={itemVariants}>
                <Card className="rounded-2xl border-2 shadow-md hover:shadow-lg transition-all duration-300">
                  <CardContent className="p-6">
                    <h3 className="font-bold mb-3 text-foreground">{faq.question}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{faq.answer}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  )
}
