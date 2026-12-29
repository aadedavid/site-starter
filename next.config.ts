import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const nextConfig: NextConfig = {
  // O tinacms importa pacotes CommonJS (color-string) que o Node nao resolve como
  // modulo externo. Sem isto, /api/tina/gql responde 500 e o CMS nao salva.
  transpilePackages: ['tinacms', 'tinacms-authjs'],
};

const withNextIntl = createNextIntlPlugin();

export default withNextIntl(nextConfig);
