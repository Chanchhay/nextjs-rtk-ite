<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

## Dont do anything i didn't ask

### Below is the filter api
- [GET] https://api.escuelajs.co/api/v1/products/?title=Generic
- [GET] https://api.escuelajs.co/api/v1/products/?price=100
- [GET] https://api.escuelajs.co/api/v1/products/?price_min=900&price_max=1000
- [GET] https://api.escuelajs.co/api/v1/products/?categoryId=1
- [GET] https://api.escuelajs.co/api/v1/products/?categorySlug=clothes
- [GET] https://api.escuelajs.co/api/v1/products/?title=Generic&price_min=900&price_max=1000&categoryId=1
- [GET] https://api.escuelajs.co/api/v1/products/?price_min=900&price_max=1000&categoryId=1&limit=10&offset=10
- [GET] https://api.escuelajs.co/api/v1/products/?price_min=100&price_max=1000&limit=10&offset=10
