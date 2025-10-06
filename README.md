# ValetUp - On-Demand Valet Parking Platform

ValetUp is a two-sided marketplace platform that connects vehicle owners with professional valet drivers, making valet parking services accessible, affordable, and convenient.

## Features

### MVP (Current Version)
- ✅ User authentication (registration & login)
- ✅ Comprehensive liability waiver system
- ✅ Customer dashboard with driver browsing
- ✅ Driver profiles with ratings and pricing
- ✅ Service request flow
- ✅ Vehicle information collection
- ✅ Mock payment system
- ✅ Responsive design with Tailwind CSS

### Planned Features (Phase 2)
- GPS tracking integration
- Real-time driver matching
- Stripe payment processing
- Driver ID verification & background checks
- Dynamic pricing algorithm
- Mobile apps (iOS/Android)
- Photo documentation
- In-app messaging
- Push notifications

## Tech Stack

- **Framework:** Next.js 15 (React 19)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Deployment:** Vercel
- **Storage (MVP):** LocalStorage (will migrate to PostgreSQL/Supabase in Phase 2)

## Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/zdawgydawgy11/valetup.git
cd valetup
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Building for Production

```bash
npm run build
npm start
```

## Project Structure

```
valetup/
├── app/
│   ├── auth/
│   │   ├── login/      # Login page
│   │   └── register/   # Registration page
│   ├── dashboard/      # Main customer dashboard
│   ├── waiver/         # Liability waiver page
│   ├── globals.css     # Global styles
│   ├── layout.tsx      # Root layout
│   └── page.tsx        # Landing page
├── public/             # Static assets
├── components/         # Reusable components (future)
└── README.md
```

## User Flows

### Customer Flow
1. Sign up with name, email, phone, username
2. Accept liability waiver and terms
3. Browse available valet drivers
4. Select preferred driver
5. Enter vehicle information
6. Confirm request
7. Driver acceptance notification

### Driver Flow (Planned)
1. Sign up with enhanced profile
2. Upload documents (license, insurance, ID)
3. Background check consent
4. Accept waiver
5. Go online/offline
6. Receive and accept requests
7. Navigate to customer
8. Complete service

## MVP Limitations

This MVP uses localStorage for data persistence. In production, this will be replaced with:
- Database (PostgreSQL via Supabase)
- Authentication service (NextAuth.js)
- Payment processing (Stripe)
- File storage (AWS S3/Cloudinary)
- Background check API (Checkr)

## Product Requirements Document

For the full product vision and roadmap, see [ValetUp_PRD.md](../ValetUp_PRD.md)

## Deployment

This app is optimized for deployment on Vercel:

1. Push code to GitHub
2. Import project in Vercel
3. Deploy automatically

## Contributing

This is a student project created by Zach Hager for BYU's Strategic Management program. Future enhancements and contributions are welcome!

## License

MIT

## Author

**Zach Hager**
- GitHub: [@zdawgydawgy11](https://github.com/zdawgydawgy11)
- LinkedIn: [Zach Hager](https://www.linkedin.com/in/zach-hager-2737b017a/)

## Acknowledgments

- Built with Claude Code
- Created as part of BYU Strategic Management coursework
- Inspired by the need for accessible valet services
