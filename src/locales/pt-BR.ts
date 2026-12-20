import type { DeepPartial, Strings } from "./types";

// Português (Brasil). Parcial de propósito: o que não está aqui cai no inglês.
export const ptBR: DeepPartial<Strings> = {
  general: {
    loading: "Carregando…",
  },
  setup: {
    description: "Disponibilize localhost:3000 em app.yourdomain.com pela Cloudflare.",
    readGuide: "Primeira vez aqui? Leia o guia",
    connectAccount: "Conecte sua conta da Cloudflare",
    createToken: {
      title: "Crie um token na Cloudflare",
      button: "Criar token ↗",
      descriptionBeforePermission:
        "O formulário da Cloudflare abre com as permissões preenchidas:",
      permission: "Account · Cloudflare Tunnel · Read + Edit",
      descriptionAfterPermission:
        "Clique em _Continue to summary_ → _Create Token_, copie e cole abaixo.",
    },
    pasteToken: {
      title: "Cole aqui",
      placeholder: "Cole o token",
      checking: "Verificando…",
      connect: "Conectar",
    },
    permissions: {
      title: "Por que essas permissões?",
      note: "Se o formulário abrir sem uma dessas linhas, adicione-a à mão.",
      tunnel: {
        name: "Account · Cloudflare Tunnel · Read + Edit",
        description: " — listar, criar e executar o túnel deste computador",
      },
      account: {
        name: "Account · Account Settings · Read",
        description: " — encontrar sua conta da Cloudflare",
      },
      dns: {
        name: "Zone · DNS · Edit",
        description: " — apontar seus subdomínios para o túnel",
      },
      zone: {
        name: "Zone · Zone · Edit",
        description: " — adicionar domínios pelo TunnelPup, incluindo os gratuitos",
      },
    },
    tokenStorage:
      "O token é armazenado no gerenciador de credenciais do sistema, nunca em um arquivo.",
    guideTitle: "Guia",
  },
};
