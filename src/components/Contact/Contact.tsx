"use client";

import { sendContactEmail } from "@/lib/emailjs";
import {
  EnvironmentOutlined,
  MailOutlined,
  SendOutlined,
} from "@ant-design/icons";
import { Button, Form, Input, message } from "antd";
import { useState } from "react";
import styles from "./Contact.module.scss";

const { TextArea } = Input;

const CONTACT_INFO = [
  { icon: MailOutlined, label: "Email", value: "pradiphazarika1996@gmail.com" },
  {
    icon: EnvironmentOutlined,
    label: "Location",
    value: "Remote / Guwahati, Assam, India",
  },
];

interface ContactFormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export default function Contact() {
  const [form] = Form.useForm<ContactFormValues>();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleFinish = async (values: ContactFormValues) => {
    // Guards against a second send firing while the first is still in
    // flight (e.g. a fast double-click before the button visually disables).
    if (isSubmitting) return;
    setIsSubmitting(true);

    try {
      await sendContactEmail({
        from_name: values.name,
        from_email: values.email,
        subject: values.subject,
        message: values.message,
      });

      message.success(
        "Thanks for reaching out — I'll get back to you within 24 hours.",
      );
      form.resetFields();
    } catch (error) {
      console.error("[contact:emailjs]", error);
      message.error(
        "Something went wrong sending your message. Please try again, or email me directly.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className={styles.section}>
      <div className={`container ${styles.grid}`}>
        {/* ---------- Left: heading + contact details ---------- */}
        <div className={styles.intro}>
          <h2 className={styles.headline}>
            Let&apos;s build something{" "}
            <span className={styles.gradientText}>extraordinary</span> together.
          </h2>

          <p className={styles.subtext}>
            Currently open for contract work and strategic partnerships. I
            typically respond within 24 hours.
          </p>

          <ul className={styles.infoList}>
            {CONTACT_INFO.map(({ icon: Icon, label, value }) => (
              <li key={label} className={styles.infoItem}>
                <span className={styles.infoIcon}>
                  <Icon />
                </span>
                <span>
                  <span className={styles.infoLabel}>{label}</span>
                  <span className={styles.infoValue}>{value}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* ---------- Right: form card ---------- */}
        <div className={styles.card}>
          <Form
            form={form}
            layout="vertical"
            onFinish={handleFinish}
            requiredMark={false}
            disabled={isSubmitting}
          >
            <div className={styles.row}>
              <Form.Item
                name="name"
                label="Name"
                rules={[
                  { required: true, message: "Please enter your name" },
                  { min: 2, message: "Name must be at least 2 characters" },
                  { max: 100, message: "Name must be under 100 characters" },
                ]}
                className={styles.formItem}
              >
                <Input placeholder="Enter Name" className={styles.input} />
              </Form.Item>

              <Form.Item
                name="email"
                label="Email"
                rules={[
                  { required: true, message: "Please enter your email" },
                  { type: "email", message: "Enter a valid email" },
                ]}
                className={styles.formItem}
              >
                <Input
                  placeholder="Enter Email"
                  className={styles.input}
                />
              </Form.Item>
            </div>

            <Form.Item
              name="subject"
              label="Subject"
              rules={[
                { required: true, message: "Please enter a subject" },
                { min: 3, message: "Subject must be at least 3 characters" },
                { max: 150, message: "Subject must be under 150 characters" },
              ]}
              className={styles.formItem}
            >
              <Input placeholder="Enter Subject" className={styles.input} />
            </Form.Item>

            <Form.Item
              name="message"
              label="Message"
              rules={[
                { required: true, message: "Please enter a message" },
                { min: 10, message: "Message must be at least 10 characters" },
                { max: 2000, message: "Message must be under 2000 characters" },
              ]}
              className={styles.formItem}
            >
              <TextArea
                placeholder="Tell me about your project..."
                rows={4}
                className={styles.input}
              />
            </Form.Item>

            <Button
              type="primary"
              htmlType="submit"
              block
              loading={isSubmitting}
              className={styles.submitBtn}
            >
              {isSubmitting ? "Sending..." : "Send Message"} <SendOutlined />
            </Button>
          </Form>
        </div>
      </div>
    </section>
  );
}
