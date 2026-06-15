import app from './app';
import { checkDatabaseConnection } from './config/db';
import { seedDbProjects } from './repositories/project.repository';
import { seedDbBlogs } from './repositories/blog.repository';

const PORT = process.env.PORT || 5000;

async function bootstrap() {
  // Check Database connection
  await checkDatabaseConnection();
  
  // Seed Database tables with initial mock records if empty
  await seedDbProjects();
  await seedDbBlogs();

  app.listen(PORT, () => {
    console.log(`🚀 TrustCore Infra backend server running on http://localhost:${PORT}`);
    console.log(`   Health checks available at http://localhost:${PORT}/api/health`);
  });
}

bootstrap().catch(err => {
  console.error('💥 Critical error during server bootstrap:', err);
  process.exit(1);
});
