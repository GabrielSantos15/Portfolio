
"use client";

import { useState, type FormEvent } from "react";
import styles from "./Contact.module.css";
import emailjs from "@emailjs/browser";
import { toast } from "sonner";

import {
  FaCheck,
  FaCopy,
  FaGithub,
  FaInstagram,
  FaLinkedin,
  FaWhatsapp,
  FaMapMarkerAlt,
  FaCode,
  FaBriefcase,
} from "react-icons/fa";
import Button from "../ui/Button";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [about, setAbout] = useState("");
  const [category, setCategory] = useState("recruitment");
  const [message, setMessage] = useState("");

  const [isSending, setIsSending] = useState(false);
  const [copied, setCopied] = useState(false);

  const emailDev = "gabriel.santos.tech256@gmail.com";

  async function sendEmail(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (isSending) return;

    // Validação adicional para campos com espaços.
    if (
      !name.trim() ||
      !email.trim() ||
      !about.trim() ||
      !message.trim()
    ) {
      toast.error("Verifique os campos obrigatórios.", {
        description: "Preencha todas as informações antes de enviar.",
      });
      return;
    }

    setIsSending(true);

    const templateParams = {
      name: name.trim(),
      email: email.trim(),
      about: about.trim(),
      category,
      message: message.trim(),
    };

    try {
      await emailjs.send(
        "service_0fzacxn",
        "template_cvczgah",
        templateParams,
        "Abb-QfaGMjtmCjbwB"
      );

      toast.success("Mensagem enviada com sucesso!", {
        description: "Obrigado pelo contato! Retornarei em breve.",
        duration: 8000,
      });

      // Limpa o formulário somente após o envio confirmado.
      setName("");
      setEmail("");
      setAbout("");
      setCategory("recruitment");
      setMessage("");

    } catch (error) {
      console.error("Erro ao enviar mensagem:", error);

      toast.error("Não foi possível enviar sua mensagem.", {
        description:
          "Verifique sua conexão e tente novamente. Seus dados foram mantidos no formulário.",
        duration: 6000,
      });

    } finally {
      setIsSending(false);
    }
  }

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(emailDev);

      setCopied(true);

      toast.success("E-mail copiado!", {
        description: "O endereço foi copiado para sua área de transferência.",
        duration: 2500,
      });

      setTimeout(() => setCopied(false), 2000);

    } catch {
      toast.error("Não foi possível copiar o e-mail.", {
        description: "Selecione e copie o endereço manualmente.",
      });
    }
  }

  return (
    <section id="contactSection" className={styles.contactSection}>
      <header className={styles.sectionHeader}>
        <h2>Contato</h2>
        <p>
          Boas oportunidades começam com uma conversa
        </p>
      </header>

      <article>
        <h3>Vamos Trabalhar Juntos</h3>

        <p>
          Estou aberto a oportunidades profissionais e projetos freelance.
          Se você tem uma vaga ou precisa tirar uma ideia do papel,
          este é o canal certo.
        </p>

        <div className={styles.contatoContainer}>
          <div className={styles.contactDetails}>
            <div className={styles.contactDetail}>
              <FaMapMarkerAlt aria-hidden="true" />
              <span>Boituva, São Paulo - Brasil</span>
            </div>

            <div className={styles.contactDetail}>
              <FaCode aria-hidden="true" />
              <span>Desenvolvimento de Software · Dados e BI</span>
            </div>

            <div className={styles.contactDetail}>
              <FaBriefcase aria-hidden="true" />
              <span>Presencial, híbrido ou remoto · Aberto a mudanças</span>
            </div>

            <div className={styles.emailContainer}>
              <a href={`mailto:${emailDev}`} className="email-text">
                {emailDev}
              </a>

              <button
                type="button"
                className={`copy-btn ${copied ? "success" : ""}`}
                onClick={handleCopy}
                aria-label="Copiar endereço de e-mail"
                title="Copiar e-mail"
              >
                {copied ? <FaCheck /> : <FaCopy />}
              </button>
            </div>

            <a
              href={`https://wa.me/15996767578?text=${encodeURIComponent(
                "Olá Gabriel, vi seu portfólio e gostaria de conversar!"
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.whatsappButton}
            >
              <FaWhatsapp />
              <span>Chamar no WhatsApp</span>
            </a>
          </div>

          <div className={styles.socialLinks}>
            <a
              href="https://github.com/GabrielSantos15"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <FaGithub />
            </a>

            <a
              href="https://www.linkedin.com/in/gabriel-santos-9217112a2"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <FaLinkedin />
            </a>

            <a
              href="https://www.instagram.com/gabrieldos5689"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              <FaInstagram />
            </a>
          </div>
        </div>
      </article>

      <article className={styles.formsContainer}>
        <form onSubmit={sendEmail} aria-busy={isSending}>
          <h3>Entre em contato</h3>

          <fieldset
            className={styles.senderInfo}
            disabled={isSending}
          >
            <span>
              <label htmlFor="nameInput">Nome</label>
              <input
                id="nameInput"
                type="text"
                placeholder="Digite seu nome"
                value={name}
                onChange={(e) => setName(e.target.value)}
                maxLength={100}
                autoComplete="name"
                required
              />
            </span>

            <span>
              <label htmlFor="emailInput">E-mail</label>
              <input
                id="emailInput"
                type="email"
                placeholder="Digite seu e-mail"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                maxLength={254}
                autoComplete="email"
                required
              />
            </span>
          </fieldset>

          <fieldset
            className={styles.messageContainer}
            disabled={isSending}
          >
            <span>
              <label htmlFor="categorySelect">Categoria</label>
              <select
                id="categorySelect"
                name="category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                required
              >
                <option value="recruitment">Recrutamento / Vaga</option>
                <option value="freelance">Projeto Freelance</option>
                <option value="networking">Networking</option>
                <option value="development">Desenvolvimento de Sistemas</option>
                <option value="automation">Dados / BI / Automação</option>
                <option value="other">Outro</option>
              </select>
            </span>

            <span>
              <label htmlFor="assuntoInput">Assunto</label>
              <input
                id="assuntoInput"
                type="text"
                placeholder="Qual o assunto?"
                value={about}
                onChange={(e) => setAbout(e.target.value)}
                maxLength={120}
                required
              />
            </span>

            <span>
              <label htmlFor="messageInput">Mensagem</label>
              <textarea
                id="messageInput"
                placeholder="Escreva sua mensagem..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                maxLength={3000}
                rows={5}
                required
              />
            </span>
          </fieldset>
          <Button type="submit" disabled={isSending}>
            {isSending ? (
              <>
                <span className={styles.loadingSpinner} />
                Enviando...
              </>
            ) : (
              "Enviar mensagem"
            )}
          </Button>
        </form>
      </article>
    </section>
  );
}
