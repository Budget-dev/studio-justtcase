'use client';
import { useState } from 'react';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, query, orderBy, doc, setDoc, deleteDoc, serverTimestamp } from 'firebase/firestore';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import type { Coupon } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';
import { PlusCircle, Trash2, TicketPercent, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { v4 as uuidv4 } from 'uuid';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export default function CouponsPage() {
  const firestore = useFirestore();
  const { toast } = useToast();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [editingCoupon, setEditingCoupon] = useState<Coupon | null>(null);

  const couponsQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return query(collection(firestore, 'coupons'), orderBy('createdAt', 'desc'));
  }, [firestore]);

  const { data: coupons, isLoading } = useCollection<Coupon>(couponsQuery);

  const handleOpenAddDialog = () => {
    setEditingCoupon(null);
    setIsDialogOpen(true);
  };

  const handleEdit = (coupon: Coupon) => {
    setEditingCoupon(coupon);
    setIsDialogOpen(true);
  };

  const handleDelete = async (id: string) => {
    if (!firestore) return;
    try {
      await deleteDoc(doc(firestore, 'coupons', id));
      toast({ title: 'Coupon Deleted', description: 'The coupon has been removed.' });
    } catch (error) {
      toast({ variant: 'destructive', title: 'Error', description: 'Could not delete coupon.' });
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!firestore) return;
    setIsSaving(true);

    const formData = new FormData(e.currentTarget);
    const couponCode = (formData.get('couponCode') as string).toUpperCase();
    const couponDiscount = formData.get('couponDiscount') as string;
    const discountType = formData.get('discountType') as 'percentage' | 'fixed';
    const discountValue = parseFloat(formData.get('discountValue') as string);
    const description = formData.get('description') as string;
    const active = editingCoupon ? editingCoupon.active : true;

    const id = editingCoupon?.id || uuidv4();
    const couponData = {
      id,
      couponCode,
      couponDiscount,
      discountType,
      discountValue,
      description,
      active,
      createdAt: editingCoupon?.createdAt || serverTimestamp(),
    };

    try {
      await setDoc(doc(firestore, 'coupons', id), couponData);
      toast({ title: editingCoupon ? 'Coupon Updated' : 'Coupon Created', description: `Coupon ${couponData.couponCode} is now live.` });
      setIsDialogOpen(false);
    } catch (error) {
      toast({ variant: 'destructive', title: 'Error', description: 'Could not save coupon.' });
    } finally {
      setIsSaving(false);
    }
  };

  const toggleStatus = async (coupon: Coupon) => {
    if (!firestore) return;
    try {
      await setDoc(doc(firestore, 'coupons', coupon.id), { ...coupon, active: !coupon.active });
      toast({ title: 'Status Updated', description: `Coupon ${coupon.couponCode} is now ${!coupon.active ? 'Active' : 'Inactive'}.` });
    } catch (error) {
      toast({ variant: 'destructive', title: 'Error', description: 'Could not update status.' });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="font-headline text-3xl font-bold">Universal Coupons</h1>
          <p className="text-muted-foreground">Manage store-wide discount codes applied at checkout.</p>
        </div>
        <Button onClick={handleOpenAddDialog}>
          <PlusCircle className="mr-2 h-4 w-4" /> Add Universal Coupon
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Active Store Coupons</CardTitle>
          <CardDescription>Coupons that can be used on any product.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Code</TableHead>
                <TableHead>Label</TableHead>
                <TableHead className="hidden md:table-cell">Description</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                Array.from({ length: 3 }).map((_, i) => (
                  <TableRow key={i}>
                    <TableCell><Skeleton className="h-8 w-24" /></TableCell>
                    <TableCell><Skeleton className="h-8 w-20" /></TableCell>
                    <TableCell className="hidden md:table-cell"><Skeleton className="h-8 w-40" /></TableCell>
                    <TableCell><Skeleton className="h-8 w-16" /></TableCell>
                    <TableCell className="text-right"><Skeleton className="h-8 w-20 ml-auto" /></TableCell>
                  </TableRow>
                ))
              ) : coupons && coupons.length > 0 ? (
                coupons.map(coupon => (
                  <TableRow key={coupon.id}>
                    <TableCell className="font-bold font-mono">{coupon.couponCode}</TableCell>
                    <TableCell>
                      <Badge variant="outline">{coupon.couponDiscount}</Badge>
                    </TableCell>
                    <TableCell className="hidden md:table-cell text-muted-foreground text-sm">
                      {coupon.description || '-'}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                         <Switch checked={coupon.active} onCheckedChange={() => toggleStatus(coupon)} />
                         <Badge variant={coupon.active ? 'default' : 'secondary'}>
                            {coupon.active ? 'Active' : 'Inactive'}
                         </Badge>
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                       <div className="flex justify-end gap-2">
                        <Button variant="ghost" size="icon" onClick={() => handleEdit(coupon)}>
                          <TicketPercent className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="text-destructive" onClick={() => handleDelete(coupon.id)}>
                          <Trash2 className="h-4 w-4" />
                        </Button>
                       </div>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={5} className="h-24 text-center">
                    No universal coupons found. Create one to start offering discounts.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <form onSubmit={handleSubmit}>
            <DialogHeader>
              <DialogTitle>{editingCoupon ? 'Edit Coupon' : 'Add New Universal Coupon'}</DialogTitle>
              <DialogDescription>
                Set up a code that applies to the entire order.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="couponCode">Coupon Code</Label>
                <Input id="couponCode" name="couponCode" placeholder="SAVE20" defaultValue={editingCoupon?.couponCode} required className="uppercase font-bold font-mono" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="couponDiscount">Discount Label (Visible to user)</Label>
                <Input id="couponDiscount" name="couponDiscount" placeholder="20% OFF" defaultValue={editingCoupon?.couponDiscount} required />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="discountType">Math Type (Internal)</Label>
                  <Select name="discountType" defaultValue={editingCoupon?.discountType || 'percentage'}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="percentage">Percentage (%)</SelectItem>
                      <SelectItem value="fixed">Fixed Amount (₹)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="discountValue">Value</Label>
                  <Input id="discountValue" name="discountValue" type="number" step="0.01" defaultValue={editingCoupon?.discountValue} required />
                </div>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="description">Description</Label>
                <Input id="description" name="description" placeholder="Storewide launch offer" defaultValue={editingCoupon?.description} required />
              </div>
            </div>
            <DialogFooter>
              <Button type="button" variant="ghost" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
              <Button type="submit" disabled={isSaving}>
                {isSaving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                {editingCoupon ? 'Update Coupon' : 'Create Coupon'}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
