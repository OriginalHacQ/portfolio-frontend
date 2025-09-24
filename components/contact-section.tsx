"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { send } from "@emailjs/browser"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faEnvelope } from "@fortawesome/free-solid-svg-icons"
import { faLinkedin, faGithub, faWhatsapp } from "@fortawesome/free-brands-svg-icons"

export function ContactSection() {
  // EmailJS integration
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  })
  const [loading, setLoading] = useState(false)
  const [response, setResponse] = useState<string|null>(null)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setResponse(null)
    try {
      await send(
        "service_l8s1y3p", // replace with your EmailJS service ID
        "template_qmd1il5", // replace with your EmailJS template ID
        {
          from_name: form.name,
          from_email: form.email,
          subject: form.subject,
          message: form.message
        },
        "6p97BkKLa7s0Q6JiO" // replace with your EmailJS public key
      )
      setResponse("Message sent successfully!")
      setForm({ name: "", email: "", subject: "", message: "" })
    } catch (err) {
      setResponse("Failed to send message. Please try again.")
    } finally {
      setLoading(false)
    }
  }
  return (
    <section id="contact" className="py-20 bg-secondary/20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">
            Let's <span className="text-primary">Connect</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-balance">
            Ready to collaborate on your next data science project? Let's discuss how we can turn your data into
            insights.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold mb-6">Get In Touch</h3>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                I'm always excited to discuss new opportunities, collaborate on interesting projects, or simply chat
                about the latest developments in data science and AI.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <Card className="bg-card border-border transition-all cursor-pointer hover:shadow-lg hover:scale-105">
                <CardContent className="p-6 flex flex-col items-center justify-center gap-2 text-center">
                  <span className="text-4xl mb-2 text-primary">
                    <FontAwesomeIcon icon={faEnvelope} size="2x" />
                  </span>
                  <div className="font-medium text-card-foreground mb-1">Email</div>
                  <a href="mailto:mirthfulmickgh12@gmail.com" className="inline-block px-4 py-2 rounded bg-primary text-primary-foreground font-semibold shadow hover:bg-primary/80 transition">mirthfulmickgh12@gmail.com</a>
                </CardContent>
              </Card>

              <Card className="bg-card border-border hover:border-primary/50 transition-colors cursor-pointer">
                <CardContent className="p-6 flex flex-col items-center justify-center gap-2 text-center">
                  <span className="text-4xl mb-2 text-blue-600">
                    <FontAwesomeIcon icon={faLinkedin} size="2x" />
                  </span>
                  <div className="font-medium text-card-foreground mb-1">LinkedIn</div>
                  <a href="https://www.linkedin.com/in/hackmankofiagyemang" target="_blank" rel="noopener noreferrer" className="inline-block px-4 py-2 rounded bg-blue-600 text-white font-semibold shadow hover:bg-blue-700 transition">hackmankofiagyemang</a>
                </CardContent>
              </Card>

              <Card className="bg-card border-border hover:border-primary/50 transition-colors cursor-pointer">
                <CardContent className="p-6 flex flex-col items-center justify-center gap-2 text-center">
                  <span className="text-4xl mb-2 text-gray-800">
                    <FontAwesomeIcon icon={faGithub} size="2x" />
                  </span>
                  <div className="font-medium text-card-foreground mb-1">GitHub</div>
                  <a href="https://github.com/OriginalHacQ" target="_blank" rel="noopener noreferrer" className="inline-block px-4 py-2 rounded bg-gray-800 text-white font-semibold shadow hover:bg-gray-900 transition">OriginalHacQ</a>
                </CardContent>
              </Card>

              <Card className="bg-card border-border hover:border-primary/50 transition-colors cursor-pointer">
                <CardContent className="p-6 flex flex-col items-center justify-center gap-2 text-center">
                  <span className="text-4xl mb-2 text-green-500">
                    <FontAwesomeIcon icon={faWhatsapp} size="2x" />
                  </span>
                  <div className="font-medium text-card-foreground mb-1">WhatsApp</div>
                  <a href="https://wa.me/233549701424" target="_blank" rel="noopener noreferrer" className="inline-block px-4 py-2 rounded bg-green-500 text-white font-semibold shadow hover:bg-green-600 transition">+233 549 701 424</a>
                </CardContent>
              </Card>
            </div>
          </div>

          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-2xl text-card-foreground">Send a Message</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-card-foreground mb-2 block">Name</label>
                    <Input name="name" value={form.name} onChange={handleChange} placeholder="Your name" className="bg-input border-border" required />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-card-foreground mb-2 block">Email</label>
                    <Input name="email" type="email" value={form.email} onChange={handleChange} placeholder="your@email.com" className="bg-input border-border" required />
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium text-card-foreground mb-2 block">Subject</label>
                  <Input name="subject" value={form.subject} onChange={handleChange} placeholder="Project collaboration" className="bg-input border-border" required />
                </div>

                <div>
                  <label className="text-sm font-medium text-card-foreground mb-2 block">Message</label>
                  <Textarea name="message" value={form.message} onChange={handleChange} placeholder="Tell me about your project..." className="bg-input border-border min-h-[120px]" required />
                </div>

                <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground" disabled={loading}>
                  <span className="mr-2">📤</span>
                  {loading ? "Sending..." : "Send Message"}
                </Button>
                {response && (
                  <div className={`text-center text-sm ${response.includes("successfully") ? "text-green-600" : "text-red-600"}`}>{response}</div>
                )}
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
