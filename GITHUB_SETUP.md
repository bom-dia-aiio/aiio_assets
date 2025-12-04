# Como fazer upload para o GitHub

## Passo 1: Criar repositório no GitHub

1. Acesse https://github.com/new
2. Escolha um nome para o repositório (ex: `aiio-assets`)
3. **NÃO** marque as opções de inicializar com README, .gitignore ou licença
4. Clique em "Create repository"

## Passo 2: Conectar e fazer push

Após criar o repositório, execute os seguintes comandos no terminal:

```bash
# Adicionar o repositório remoto (substitua SEU_USUARIO e NOME_DO_REPO)
git remote add origin https://github.com/SEU_USUARIO/NOME_DO_REPO.git

# Renomear branch principal para main (se necessário)
git branch -M main

# Fazer push do código
git push -u origin main
```

## Alternativa: Usar SSH

Se você preferir usar SSH:

```bash
git remote add origin git@github.com:SEU_USUARIO/NOME_DO_REPO.git
git branch -M main
git push -u origin main
```

## Próximos commits

Para commits futuros, use:

```bash
git add .
git commit -m "Sua mensagem de commit"
git push
```


