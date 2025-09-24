import { Response } from 'express';
import { PrismaClient } from '@prisma/client';
import { AuthRequest } from '../middleware/authMiddleware';

const prisma = new PrismaClient();

export const upgradeSubscription = async (req: AuthRequest, res: Response) => {
  const { slug } = req.params;
  
  // Ensure the admin is upgrading their own tenant
  const tenant = await prisma.tenant.findUnique({ where: { id: req.user!.tenantId } });
  if (tenant?.slug !== slug) {
      return res.status(403).json({ message: "You can only upgrade your own tenant's subscription." });
  }

  try {
    const updatedTenant = await prisma.tenant.update({
      where: { slug },
      data: { plan: 'PRO' },
    });
    res.status(200).json({ message: `Tenant ${updatedTenant.name} has been upgraded to the PRO plan.` });
  } catch (error) {
    res.status(500).json({ message: 'Failed to upgrade subscription.' });
  }
};