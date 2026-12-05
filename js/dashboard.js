
        var storage = { get: function(k) { try { return localStorage.getItem(k); } catch(e) { return null; } }, set: function(k, v) { try { localStorage.setItem(k, v); } catch(e) {} }, remove: function(k) { try { localStorage.removeItem(k); } catch(e) {} } };
        const CUSTOMER_DB = [
            { account: '4829173856', ssn: '1234', dob: '1985-06-15', email: 'john@email.com', name: 'John Smith', initials: 'JS', accounts: [
                { id: 'a1', type: 'Premium Checking', number: '4829173856', balance: 12480.50 },
                { id: 'a2', type: 'High-Yield Savings', number: '2190467382', balance: 45200.00 },
                { id: 'a3', type: 'Platinum Credit Card', number: '7712938164', balance: -2340.00 }
            ], transactions: [
                { desc: 'Salary Deposit', type: 'credit', amount: 5200.00, date: 'Today', icon: 'in', senderName: 'Ameris Global Payroll', senderAccount: 'AMERIS-PAYROLL', receiverName: 'John Smith', receiverAccount: '4829173856', purpose: 'Monthly Salary', reference: 'TXN-A1B2C3', status: 'completed', timestamp: new Date().toISOString() },
                { desc: 'Whole Foods Market', type: 'debit', amount: 87.43, date: 'Today', icon: 'out', senderName: 'John Smith', senderAccount: '4829173856', receiverName: 'Whole Foods Market', receiverAccount: '7001839256', purpose: 'Grocery Purchase', reference: 'TXN-D4E5F6', status: 'completed', timestamp: new Date().toISOString() },
                { desc: 'Transfer to Savings', type: 'debit', amount: 500.00, date: 'Yesterday', icon: 'transfer', senderName: 'John Smith', senderAccount: '4829173856', receiverName: 'John Smith', receiverAccount: '2190467382', purpose: 'Savings Transfer', reference: 'TXN-G7H8I9', status: 'completed', timestamp: new Date(Date.now() - 86400000).toISOString() },
                { desc: 'Amazon.com', type: 'debit', amount: 129.99, date: 'Yesterday', icon: 'out', senderName: 'John Smith', senderAccount: '4829173856', receiverName: 'Amazon.com', receiverAccount: 'AMZ-US', purpose: 'Online Shopping', reference: 'TXN-J0K1L2', status: 'completed', timestamp: new Date(Date.now() - 86400000).toISOString() },
                { desc: 'Dividend Payment', type: 'credit', amount: 34.50, date: '2 days ago', icon: 'in', senderName: 'Vanguard Investments', senderAccount: 'VG-123456', receiverName: 'John Smith', receiverAccount: '4829173856', purpose: 'Quarterly Dividend', reference: 'TXN-M3N4O5', status: 'completed', timestamp: new Date(Date.now() - 172800000).toISOString() },
                { desc: 'Electric Bill', type: 'debit', amount: 142.00, date: '2 days ago', icon: 'out', senderName: 'John Smith', senderAccount: '4829173856', receiverName: 'Georgia Power Co', receiverAccount: '5502783491', purpose: 'Monthly Electric Bill', reference: 'TXN-P6Q7R8', status: 'completed', timestamp: new Date(Date.now() - 172800000).toISOString() },
                { desc: 'Starbucks', type: 'debit', amount: 5.75, date: '3 days ago', icon: 'out', senderName: 'John Smith', senderAccount: '4829173856', receiverName: 'Starbucks #4521', receiverAccount: '3009571284', purpose: 'Coffee Purchase', reference: 'TXN-S9T0U1', status: 'completed', timestamp: new Date(Date.now() - 259200000).toISOString() },
                { desc: 'Interest Payment', type: 'credit', amount: 12.84, date: '5 days ago', icon: 'in', senderName: 'Ameris Global', senderAccount: 'AMERIS-GLOBAL-INT', receiverName: 'John Smith', receiverAccount: '4829173856', purpose: 'Savings Interest', reference: 'TXN-V2W3X4', status: 'completed', timestamp: new Date(Date.now() - 432000000).toISOString() },
            ]},
            { account: '6678523190', ssn: '5678', dob: '1990-11-22', email: 'sarah@email.com', name: 'Sarah Johnson', initials: 'SJ', accounts: [
                { id: 'b1', type: 'Premium Savings', number: '6678523190', balance: 89200.75 },
                { id: 'b2', type: 'Basic Checking', number: '3345782910', balance: 3250.00 },
            ], transactions: [
                { desc: 'Paycheck Deposit', type: 'credit', amount: 3800.00, date: 'Today', icon: 'in', senderName: 'Acme Corp Payroll', senderAccount: 'ACME-PR', receiverName: 'Sarah Johnson', receiverAccount: '6678523190', purpose: 'Monthly Salary', reference: 'TXN-B2C3D4', status: 'completed', timestamp: new Date().toISOString() },
                { desc: 'Target', type: 'debit', amount: 156.32, date: 'Today', icon: 'out', senderName: 'Sarah Johnson', senderAccount: '6678523190', receiverName: 'Target Stores', receiverAccount: '4411837256', purpose: 'Retail Purchase', reference: 'TXN-E5F6G7', status: 'completed', timestamp: new Date().toISOString() },
                { desc: 'Auto Transfer to Savings', type: 'debit', amount: 800.00, date: 'Yesterday', icon: 'transfer', senderName: 'Sarah Johnson', senderAccount: '6678523190', receiverName: 'Sarah Johnson', receiverAccount: '3345782910', purpose: 'Auto Savings Transfer', reference: 'TXN-H8I9J0', status: 'completed', timestamp: new Date(Date.now() - 86400000).toISOString() },
                { desc: 'Netflix', type: 'debit', amount: 15.99, date: 'Yesterday', icon: 'out', senderName: 'Sarah Johnson', senderAccount: '6678523190', receiverName: 'Netflix Inc', receiverAccount: 'NFLX-USA', purpose: 'Monthly Subscription', reference: 'TXN-K1L2M3', status: 'completed', timestamp: new Date(Date.now() - 86400000).toISOString() },
                { desc: 'Shell Gas', type: 'debit', amount: 42.50, date: '3 days ago', icon: 'out', senderName: 'Sarah Johnson', senderAccount: '6678523190', receiverName: 'Shell Oil Co', receiverAccount: '8807965132', purpose: 'Fuel Purchase', reference: 'TXN-N4O5P6', status: 'completed', timestamp: new Date(Date.now() - 259200000).toISOString() },
            ]},
            { account: '7231648920', ssn: '9012', dob: '2000-03-08', email: 'mike@email.com', name: 'Michael Chen', initials: 'MC', accounts: [
                { id: 'c1', type: 'Basic Checking', number: '7231648920', balance: 8750.00 },
                { id: 'c2', type: 'Student Banking', number: '8902573418', balance: 2340.00 },
            ], transactions: [
                { desc: 'Part-time Job Deposit', type: 'credit', amount: 1200.00, date: 'Today', icon: 'in', senderName: 'University of Tech', senderAccount: 'UOT-PAYROLL', receiverName: 'Michael Chen', receiverAccount: '7231648920', purpose: 'Student Employment', reference: 'TXN-Q7R8S9', status: 'completed', timestamp: new Date().toISOString() },
                { desc: 'Campus Dining', type: 'debit', amount: 12.50, date: 'Today', icon: 'out', senderName: 'Michael Chen', senderAccount: '7231648920', receiverName: 'UOT Dining Services', receiverAccount: '2204673189', purpose: 'Meal Purchase', reference: 'TXN-T0U1V2', status: 'completed', timestamp: new Date().toISOString() },
                { desc: 'Textbook Purchase', type: 'debit', amount: 89.99, date: 'Yesterday', icon: 'out', senderName: 'Michael Chen', senderAccount: '7231648920', receiverName: 'Campus Bookstore', receiverAccount: '6619832754', purpose: 'Course Materials', reference: 'TXN-W3X4Y5', status: 'completed', timestamp: new Date(Date.now() - 86400000).toISOString() },
                { desc: 'Transfer to Savings', type: 'debit', amount: 200.00, date: 'Yesterday', icon: 'transfer', senderName: 'Michael Chen', senderAccount: '7231648920', receiverName: 'Michael Chen', receiverAccount: '8902573418', purpose: 'Weekly Savings Transfer', reference: 'TXN-Z6A7B8', status: 'completed', timestamp: new Date(Date.now() - 86400000).toISOString() },
                { desc: 'Spotify', type: 'debit', amount: 9.99, date: '3 days ago', icon: 'out', senderName: 'Michael Chen', senderAccount: '7231648920', receiverName: 'Spotify AB', receiverAccount: 'SPOT-SE', purpose: 'Music Subscription', reference: 'TXN-C9D0E1', status: 'completed', timestamp: new Date(Date.now() - 259200000).toISOString() },
            ]},
            { account: '8000356791', ssn: '8000', dob: '1964-09-02', email: 'support.amerisglobal@gmail.com', name: 'Keanu Reeves', initials: 'KR', status: 'restricted', accounts: [
                { id: 'kr1', type: 'Premium Checking', number: '8000356791', balance: 350000.00 },
                { id: 'kr2', type: 'High-Yield Savings', number: '8001823459', balance: 2500000.00 },
            ], transactions: [
                { desc: 'Transfer to Ameris Global Rental', type: 'debit', amount: 300000.00, date: 'Today', icon: 'out', senderName: 'Keanu Reeves', senderAccount: '8000356791', receiverName: 'Ameris Global Rental', receiverAccount: '1357246800', purpose: 'Rental Payment', reference: 'TXN-KR-053', status: 'completed', timestamp: new Date().toISOString() },
                { desc: 'Transfer to Ameris Global Rental', type: 'debit', amount: 150000.00, date: 'Today', icon: 'out', senderName: 'Keanu Reeves', senderAccount: '8000356791', receiverName: 'Ameris Global Rental', receiverAccount: '1357246800', purpose: 'Rental Payment', reference: 'TXN-KR-054', status: 'completed', timestamp: new Date().toISOString() },
                { desc: 'The Matrix Resurrections Residual', type: 'credit', amount: 850000.00, date: 'Jun 20, 2026', icon: 'in', senderName: 'Warner Bros Studios', senderAccount: 'WB-HOLLYWOOD', receiverName: 'Keanu Reeves', receiverAccount: '8000356791', purpose: 'Film Residuals', reference: 'TXN-KR-001', status: 'completed', timestamp: new Date('2026-06-20').toISOString() },
                { desc: 'John Wick 5 Advance Payment', type: 'credit', amount: 2500000.00, date: 'Jun 18, 2026', icon: 'in', senderName: 'Lionsgate Films', senderAccount: 'LG-ENT-USA', receiverName: 'Keanu Reeves', receiverAccount: '8000356791', purpose: 'Film Advance', reference: 'TXN-KR-002', status: 'completed', timestamp: new Date('2026-06-18').toISOString() },
                { desc: 'Arch Motorcycle - KRGT-1 Custom', type: 'debit', amount: 85000.00, date: 'Jun 15, 2026', icon: 'out', senderName: 'Keanu Reeves', senderAccount: '8000356791', receiverName: 'Arch Motorcycle Company', receiverAccount: '7007529813', purpose: 'Custom Motorcycle', reference: 'TXN-KR-003', status: 'completed', timestamp: new Date('2026-06-15').toISOString() },
                { desc: 'Transfer to High-Yield Savings', type: 'debit', amount: 200000.00, date: 'Jun 10, 2026', icon: 'transfer', senderName: 'Keanu Reeves', senderAccount: '8000356791', receiverName: 'Keanu Reeves', receiverAccount: '8001823459', purpose: 'Savings Allocation', reference: 'TXN-KR-004', status: 'completed', timestamp: new Date('2026-06-10').toISOString() },
                { desc: 'Charity Donation - Stand Up to Cancer', type: 'debit', amount: 500000.00, date: 'Jun 5, 2026', icon: 'out', senderName: 'Keanu Reeves', senderAccount: '8000356791', receiverName: 'Stand Up to Cancer', receiverAccount: 'SU2C-ORG', purpose: 'Charitable Donation', reference: 'TXN-KR-005', status: 'completed', timestamp: new Date('2026-06-05').toISOString() },
                { desc: 'Beverly Hills Property Tax', type: 'debit', amount: 45000.00, date: 'Jun 1, 2026', icon: 'out', senderName: 'Keanu Reeves', senderAccount: '8000356791', receiverName: 'LA County Tax Office', receiverAccount: '4400793512', purpose: 'Property Tax', reference: 'TXN-KR-006', status: 'completed', timestamp: new Date('2026-06-01').toISOString() },
                { desc: 'BRZRKR #12 Comic Revenue', type: 'credit', amount: 320000.00, date: 'May 25, 2026', icon: 'in', senderName: 'BOOM! Studios', senderAccount: 'BOOM-COMICS', receiverName: 'Keanu Reeves', receiverAccount: '8000356791', purpose: 'Comic Revenue Share', reference: 'TXN-KR-007', status: 'completed', timestamp: new Date('2026-05-25').toISOString() },
                { desc: 'Book Royalties - Publisher', type: 'credit', amount: 180000.00, date: 'May 15, 2026', icon: 'in', senderName: 'Penguin Random House', senderAccount: 'PRH-PUBLISHING', receiverName: 'Keanu Reeves', receiverAccount: '8000356791', purpose: 'Book Sales', reference: 'TXN-KR-008', status: 'completed', timestamp: new Date('2026-05-15').toISOString() },
                { desc: 'Four Seasons Maui - Dog Island Retreat', type: 'debit', amount: 12500.00, date: 'May 10, 2026', icon: 'out', senderName: 'Keanu Reeves', senderAccount: '8000356791', receiverName: 'Four Seasons Maui', receiverAccount: '9900238674', purpose: 'Vacation', reference: 'TXN-KR-009', status: 'completed', timestamp: new Date('2026-05-10').toISOString() },
                { desc: 'Quarterly Dividend - Vanguard Index', type: 'credit', amount: 75000.00, date: 'May 1, 2026', icon: 'in', senderName: 'Vanguard Total Market Index', senderAccount: 'VG-INDEX-USA', receiverName: 'Keanu Reeves', receiverAccount: '8000356791', purpose: 'Dividend Payout', reference: 'TXN-KR-010', status: 'completed', timestamp: new Date('2026-05-01').toISOString() },
                { desc: 'SAG-AFTRA Residual Payment', type: 'credit', amount: 425000.00, date: 'Apr 20, 2026', icon: 'in', senderName: 'SAG-AFTRA', senderAccount: 'SAG-RESIDUALS', receiverName: 'Keanu Reeves', receiverAccount: '8000356791', purpose: 'Union Residuals', reference: 'TXN-KR-011', status: 'completed', timestamp: new Date('2026-04-20').toISOString() },
                { desc: 'Malibu Home Renovation', type: 'debit', amount: 275000.00, date: 'Apr 10, 2026', icon: 'out', senderName: 'Keanu Reeves', senderAccount: '8000356791', receiverName: 'Coastal Construction Co', receiverAccount: '8800914735', purpose: 'Home Renovation', reference: 'TXN-KR-012', status: 'completed', timestamp: new Date('2026-04-10').toISOString() },
                { desc: 'John Wick 4 Residual Payment', type: 'credit', amount: 1200000.00, date: 'Mar 30, 2026', icon: 'in', senderName: 'Lionsgate Films', senderAccount: 'LG-ENT-USA', receiverName: 'Keanu Reeves', receiverAccount: '8000356791', purpose: 'Film Residuals', reference: 'TXN-KR-013', status: 'completed', timestamp: new Date('2026-03-30').toISOString() },
                { desc: 'Charity - SickKids Foundation', type: 'debit', amount: 350000.00, date: 'Mar 15, 2026', icon: 'out', senderName: 'Keanu Reeves', senderAccount: '8000356791', receiverName: 'SickKids Foundation', receiverAccount: 'SK-CHARITY', purpose: 'Charitable Donation', reference: 'TXN-KR-014', status: 'completed', timestamp: new Date('2026-03-15').toISOString() },
                { desc: 'BRZRKR Netflix Option Payment', type: 'credit', amount: 1800000.00, date: 'Feb 28, 2026', icon: 'in', senderName: 'Netflix Studios', senderAccount: 'NFLX-ENT', receiverName: 'Keanu Reeves', receiverAccount: '8000356791', purpose: 'Film/TV Rights', reference: 'TXN-KR-015', status: 'completed', timestamp: new Date('2026-02-28').toISOString() },
                { desc: 'Porsche 911 GT3 RS Purchase', type: 'debit', amount: 225000.00, date: 'Feb 14, 2026', icon: 'out', senderName: 'Keanu Reeves', senderAccount: '8000356791', receiverName: 'Porsche Beverly Hills', receiverAccount: '5500413826', purpose: 'Vehicle Purchase', reference: 'TXN-KR-016', status: 'completed', timestamp: new Date('2026-02-14').toISOString() },
                { desc: 'The Matrix 20th Anniversary Royalties', type: 'credit', amount: 950000.00, date: 'Jan 31, 2026', icon: 'in', senderName: 'Warner Bros Studios', senderAccount: 'WB-HOLLYWOOD', receiverName: 'Keanu Reeves', receiverAccount: '8000356791', purpose: 'Film Royalties', reference: 'TXN-KR-017', status: 'completed', timestamp: new Date('2026-01-31').toISOString() },
                { desc: 'Transfer to Investment Account', type: 'debit', amount: 500000.00, date: 'Jan 15, 2026', icon: 'transfer', senderName: 'Keanu Reeves', senderAccount: '8000356791', receiverName: 'Keanu Reeves', receiverAccount: '8002567431', purpose: 'Investment Transfer', reference: 'TXN-KR-018', status: 'completed', timestamp: new Date('2026-01-15').toISOString() },
                { desc: 'Year-End Tax Payment - IRS', type: 'debit', amount: 3200000.00, date: 'Dec 30, 2025', icon: 'out', senderName: 'Keanu Reeves', senderAccount: '8000356791', receiverName: 'IRS', receiverAccount: 'IRS-TAX', purpose: 'Estimated Tax Payment', reference: 'TXN-KR-019', status: 'completed', timestamp: new Date('2025-12-30').toISOString() },
                { desc: 'Christmas Charity - Children\'s Hospital LA', type: 'debit', amount: 600000.00, date: 'Dec 20, 2025', icon: 'out', senderName: 'Keanu Reeves', senderAccount: '8000356791', receiverName: 'Children\'s Hospital LA', receiverAccount: 'CHLA-ORG', purpose: 'Charitable Donation', reference: 'TXN-KR-020', status: 'completed', timestamp: new Date('2025-12-20').toISOString() },
                { desc: 'Constantine 2 Development Fee', type: 'credit', amount: 750000.00, date: 'Dec 5, 2025', icon: 'in', senderName: 'DC Entertainment', senderAccount: 'DC-FILMS', receiverName: 'Keanu Reeves', receiverAccount: '8000356791', purpose: 'Film Development', reference: 'TXN-KR-021', status: 'completed', timestamp: new Date('2025-12-05').toISOString() },
                { desc: 'Man of Tai Chi DVD/Streaming Revenue', type: 'credit', amount: 120000.00, date: 'Nov 15, 2025', icon: 'in', senderName: 'Universal Pictures', senderAccount: 'UNIVERSAL-DIST', receiverName: 'Keanu Reeves', receiverAccount: '8000356791', purpose: 'Distribution Revenue', reference: 'TXN-KR-022', status: 'completed', timestamp: new Date('2025-11-15').toISOString() },
                { desc: 'Arch Motorcycle - Factory Expansion', type: 'debit', amount: 450000.00, date: 'Nov 1, 2025', icon: 'out', senderName: 'Keanu Reeves', senderAccount: '8000356791', receiverName: 'Arch Motorcycle Co', receiverAccount: 'ARCH-FAC', purpose: 'Business Investment', reference: 'TXN-KR-023', status: 'completed', timestamp: new Date('2025-11-01').toISOString() },
                { desc: 'BRZRKR Annual Licensing Revenue', type: 'credit', amount: 560000.00, date: 'Oct 15, 2025', icon: 'in', senderName: 'BOOM! Studios', senderAccount: 'BOOM-LICENSING', receiverName: 'Keanu Reeves', receiverAccount: '8000356791', purpose: 'Licensing Revenue', reference: 'TXN-KR-024', status: 'completed', timestamp: new Date('2025-10-15').toISOString() },
                { desc: 'Property Insurance Premium', type: 'debit', amount: 28000.00, date: 'Oct 1, 2025', icon: 'out', senderName: 'Keanu Reeves', senderAccount: '8000356791', receiverName: 'Chubb Insurance', receiverAccount: 'CHUBB-INS', purpose: 'Insurance Premium', reference: 'TXN-KR-025', status: 'completed', timestamp: new Date('2025-10-01').toISOString() },
                { desc: 'Speed 30th Anniversary Syndication', type: 'credit', amount: 380000.00, date: 'Sep 20, 2025', icon: 'in', senderName: '20th Century Studios', senderAccount: 'FOX-SYNDICATION', receiverName: 'Keanu Reeves', receiverAccount: '8000356791', purpose: 'Syndication Royalties', reference: 'TXN-KR-026', status: 'completed', timestamp: new Date('2025-09-20').toISOString() },
                { desc: 'Canadian Real Estate Investment', type: 'debit', amount: 1500000.00, date: 'Sep 5, 2025', icon: 'out', senderName: 'Keanu Reeves', senderAccount: '8000356791', receiverName: 'Toronto Property Trust', receiverAccount: 'TOR-PROP', purpose: 'Real Estate Investment', reference: 'TXN-KR-027', status: 'completed', timestamp: new Date('2025-09-05').toISOString() },
                { desc: 'Point Break Residual Check', type: 'credit', amount: 95000.00, date: 'Aug 20, 2025', icon: 'in', senderName: '20th Century Studios', senderAccount: 'FOX-RESIDUALS', receiverName: 'Keanu Reeves', receiverAccount: '8000356791', purpose: 'Film Residuals', reference: 'TXN-KR-028', status: 'completed', timestamp: new Date('2025-08-20').toISOString() },
                { desc: 'Malibu Property Staff Payroll', type: 'debit', amount: 32000.00, date: 'Aug 1, 2025', icon: 'out', senderName: 'Keanu Reeves', senderAccount: '8000356791', receiverName: 'Estate Management Services', receiverAccount: 'EMS-PAYROLL', purpose: 'Staff Payroll', reference: 'TXN-KR-029', status: 'completed', timestamp: new Date('2025-08-01').toISOString() },
                { desc: 'Toyota Land Cruiser Donation', type: 'debit', amount: 65000.00, date: 'Jul 15, 2025', icon: 'out', senderName: 'Keanu Reeves', senderAccount: '8000356791', receiverName: 'LA Food Bank', receiverAccount: 'LAFB-CHARITY', purpose: 'Vehicle Donation', reference: 'TXN-KR-030', status: 'completed', timestamp: new Date('2025-07-15').toISOString() },
                { desc: 'Bill & Ted Face the Music Royalties', type: 'credit', amount: 210000.00, date: 'Jul 1, 2025', icon: 'in', senderName: 'Orion Pictures', senderAccount: 'ORION-ENT', receiverName: 'Keanu Reeves', receiverAccount: '8000356791', purpose: 'Film Royalties', reference: 'TXN-KR-031', status: 'completed', timestamp: new Date('2025-07-01').toISOString() },
                { desc: 'Annual Portfolio Rebalance', type: 'debit', amount: 750000.00, date: 'Jun 10, 2025', icon: 'transfer', senderName: 'Keanu Reeves', senderAccount: '8000356791', receiverName: 'Fidelity Investments', receiverAccount: 'FID-BROKERAGE', purpose: 'Investment Allocation', reference: 'TXN-KR-032', status: 'completed', timestamp: new Date('2025-06-10').toISOString() },
                { desc: 'John Wick Chapter 4 Backend', type: 'credit', amount: 4500000.00, date: 'May 15, 2025', icon: 'in', senderName: 'Lionsgate Films', senderAccount: 'LG-BACKEND', receiverName: 'Keanu Reeves', receiverAccount: '8000356791', purpose: 'Backend Compensation', reference: 'TXN-KR-033', status: 'completed', timestamp: new Date('2025-05-15').toISOString() },
                { desc: 'Gemini Role 30th Anniversary Residual', type: 'credit', amount: 45000.00, date: 'Apr 20, 2025', icon: 'in', senderName: 'Paramount Pictures', senderAccount: 'PAR-RESIDUALS', receiverName: 'Keanu Reeves', receiverAccount: '8000356791', purpose: 'Film Residual', reference: 'TXN-KR-034', status: 'completed', timestamp: new Date('2025-04-20').toISOString() },
                { desc: 'Venice Italy Apartment Purchase', type: 'debit', amount: 2100000.00, date: 'Apr 1, 2025', icon: 'out', senderName: 'Keanu Reeves', senderAccount: '8000356791', receiverName: 'Venice Real Estate SRL', receiverAccount: 'VRE-ITALY', purpose: 'International Property', reference: 'TXN-KR-035', status: 'completed', timestamp: new Date('2025-04-01').toISOString() },
                { desc: 'BRZRKR #6-#12 Production Bonus', type: 'credit', amount: 890000.00, date: 'Mar 10, 2025', icon: 'in', senderName: 'BOOM! Studios', senderAccount: 'BOOM-PRODUCTION', receiverName: 'Keanu Reeves', receiverAccount: '8000356791', purpose: 'Production Bonus', reference: 'TXN-KR-036', status: 'completed', timestamp: new Date('2025-03-10').toISOString() },
                { desc: 'Los Angeles Gala for Cancer Research', type: 'debit', amount: 100000.00, date: 'Feb 20, 2025', icon: 'out', senderName: 'Keanu Reeves', senderAccount: '8000356791', receiverName: 'City of Hope', receiverAccount: 'COH-GALA', purpose: 'Charity Gala Sponsorship', reference: 'TXN-KR-037', status: 'completed', timestamp: new Date('2025-02-20').toISOString() },
                { desc: 'The Devil\'s Advocate Residual', type: 'credit', amount: 165000.00, date: 'Feb 1, 2025', icon: 'in', senderName: 'Warner Bros Studios', senderAccount: 'WB-CLASSICS', receiverName: 'Keanu Reeves', receiverAccount: '8000356791', purpose: 'Film Residual', reference: 'TXN-KR-038', status: 'completed', timestamp: new Date('2025-02-01').toISOString() },
                { desc: 'Canadian Wilderness Conservation Donation', type: 'debit', amount: 200000.00, date: 'Jan 10, 2025', icon: 'out', senderName: 'Keanu Reeves', senderAccount: '8000356791', receiverName: 'Nature Conservancy Canada', receiverAccount: 'NCC-CA', purpose: 'Environmental Donation', reference: 'TXN-KR-039', status: 'completed', timestamp: new Date('2025-01-10').toISOString() },
                { desc: 'The Matrix 25th Anniversary Profit Share', type: 'credit', amount: 2100000.00, date: 'Dec 25, 2024', icon: 'in', senderName: 'Warner Bros Studios', senderAccount: 'WB-PROFIT-SHARE', receiverName: 'Keanu Reeves', receiverAccount: '8000356791', purpose: 'Profit Participation', reference: 'TXN-KR-040', status: 'completed', timestamp: new Date('2024-12-25').toISOString() },
                { desc: 'Keanu\'s Private Art Collection Purchase', type: 'debit', amount: 120000.00, date: 'Nov 20, 2024', icon: 'out', senderName: 'Keanu Reeves', senderAccount: '8000356791', receiverName: 'Gagosian Gallery', receiverAccount: 'GAGOSIAN-NY', purpose: 'Art Acquisition', reference: 'TXN-KR-041', status: 'completed', timestamp: new Date('2024-11-20').toISOString() },
                { desc: 'Toyota Land Cruiser Maintenance', type: 'debit', amount: 3200.00, date: 'Nov 5, 2024', icon: 'out', senderName: 'Keanu Reeves', senderAccount: '8000356791', receiverName: 'Toyota Santa Monica', receiverAccount: 'T-SM-SERVICE', purpose: 'Vehicle Service', reference: 'TXN-KR-042', status: 'completed', timestamp: new Date('2024-11-05').toISOString() },
                { desc: 'The Matrix Resurrections Streaming Bonus', type: 'credit', amount: 680000.00, date: 'Oct 15, 2024', icon: 'in', senderName: 'HBO Max', senderAccount: 'HBO-STREAMING', receiverName: 'Keanu Reeves', receiverAccount: '8000356791', purpose: 'Streaming Revenue', reference: 'TXN-KR-043', status: 'completed', timestamp: new Date('2024-10-15').toISOString() },
                { desc: 'Shakespeare in the Park Donation', type: 'debit', amount: 50000.00, date: 'Oct 1, 2024', icon: 'out', senderName: 'Keanu Reeves', senderAccount: '8000356791', receiverName: 'Public Theater NY', receiverAccount: 'PUBLIC-NY', purpose: 'Arts Donation', reference: 'TXN-KR-044', status: 'completed', timestamp: new Date('2024-10-01').toISOString() },
                { desc: 'Siberian Husky Rescue Donation', type: 'debit', amount: 25000.00, date: 'Sep 15, 2024', icon: 'out', senderName: 'Keanu Reeves', senderAccount: '8000356791', receiverName: 'No-Kill LA Shelter', receiverAccount: 'NKLA-RESCUE', purpose: 'Animal Rescue', reference: 'TXN-KR-045', status: 'completed', timestamp: new Date('2024-09-15').toISOString() },
                { desc: 'Bram Stoker\'s Dracula Residual', type: 'credit', amount: 85000.00, date: 'Sep 1, 2024', icon: 'in', senderName: 'Columbia Pictures', senderAccount: 'SONY-RESIDUALS', receiverName: 'Keanu Reeves', receiverAccount: '8000356791', purpose: 'Film Residual', reference: 'TXN-KR-046', status: 'completed', timestamp: new Date('2024-09-01').toISOString() },
                { desc: 'Speed 4K Remaster Royalty', type: 'credit', amount: 120000.00, date: 'Aug 10, 2024', icon: 'in', senderName: 'Disney/Fox', senderAccount: 'DISNEY-REMASTER', receiverName: 'Keanu Reeves', receiverAccount: '8000356791', purpose: 'Remaster Royalty', reference: 'TXN-KR-047', status: 'completed', timestamp: new Date('2024-08-10').toISOString() },
                { desc: 'Sun Valley Idaho Cabin Purchase', type: 'debit', amount: 3200000.00, date: 'Jul 25, 2024', icon: 'out', senderName: 'Keanu Reeves', senderAccount: '8000356791', receiverName: 'Sun Valley Properties', receiverAccount: 'SV-REALTY', purpose: 'Vacation Property', reference: 'TXN-KR-048', status: 'completed', timestamp: new Date('2024-07-25').toISOString() },
                { desc: 'BRZRKR #1 Comic Launch Revenue', type: 'credit', amount: 1500000.00, date: 'Jul 1, 2024', icon: 'in', senderName: 'BOOM! Studios', senderAccount: 'BOOM-LAUNCH', receiverName: 'Keanu Reeves', receiverAccount: '8000356791', purpose: 'Comic Launch Revenue', reference: 'TXN-KR-049', status: 'completed', timestamp: new Date('2024-07-01').toISOString() },
                { desc: 'Dog Park Donation - Los Angeles', type: 'debit', amount: 75000.00, date: 'Jun 15, 2024', icon: 'out', senderName: 'Keanu Reeves', senderAccount: '8000356791', receiverName: 'LA Parks Foundation', receiverAccount: 'LAPK-FOUND', purpose: 'Community Donation', reference: 'TXN-KR-050', status: 'completed', timestamp: new Date('2024-06-15').toISOString() },
                { desc: 'Toyota Land Cruiser Purchase', type: 'debit', amount: 85000.00, date: 'Mar 10, 2024', icon: 'out', senderName: 'Keanu Reeves', senderAccount: '8000356791', receiverName: 'Toyota of Hollywood', receiverAccount: 'TOY-HOLLY', purpose: 'Vehicle Purchase', reference: 'TXN-KR-051', status: 'completed', timestamp: new Date('2024-03-10').toISOString() },
                { desc: 'John Wick 4 Global Box Office Bonus', type: 'credit', amount: 5800000.00, date: 'Feb 28, 2024', icon: 'in', senderName: 'Lionsgate Films', senderAccount: 'LG-BOXOFFICE', receiverName: 'Keanu Reeves', receiverAccount: '8000356791', purpose: 'Box Office Bonus', reference: 'TXN-KR-052', status: 'completed', timestamp: new Date('2024-02-28').toISOString() },
            ]},
            { account: '5847291036', ssn: '5847', dob: '2005-01-15', email: 'info@ilpremierinsurance.com', name: 'Illinois Premier Insurance Co', initials: 'IPI', accounts: [
                { id: 'ipi1', type: 'Business Checking', number: '5847291036', balance: 250000.00 },
                { id: 'ipi2', type: 'Business Savings', number: '5847291037', balance: 500000.00 },
            ], transactions: [
                { desc: 'Premium Collection - Policy #POL-2024-001', type: 'credit', amount: 12500.00, date: 'Today', icon: 'in', senderName: 'Policyholder Payment', senderAccount: '9003847261', receiverName: 'Illinois Premier Insurance Co', receiverAccount: '5847291036', purpose: 'Insurance Premium', reference: 'TXN-IPI-001', status: 'completed', timestamp: new Date().toISOString() },
                { desc: 'Claim Payout - Auto Claim #CLM-4832', type: 'debit', amount: 8750.00, date: 'Today', icon: 'out', senderName: 'Illinois Premier Insurance Co', senderAccount: '5847291036', receiverName: 'Auto Repair Solutions', receiverAccount: '6001928473', purpose: 'Claim Settlement', reference: 'TXN-IPI-002', status: 'completed', timestamp: new Date().toISOString() },
                { desc: 'Reinsurance Premium - Q3', type: 'debit', amount: 45000.00, date: 'Yesterday', icon: 'out', senderName: 'Illinois Premier Insurance Co', senderAccount: '5847291036', receiverName: 'Global Reinsurance Corp', receiverAccount: '7002819356', purpose: 'Reinsurance Premium', reference: 'TXN-IPI-003', status: 'completed', timestamp: new Date(Date.now() - 86400000).toISOString() },
                { desc: 'Commercial Property Premium', type: 'credit', amount: 28300.00, date: 'Yesterday', icon: 'in', senderName: 'Meridian Office Park', senderAccount: '9004526178', receiverName: 'Illinois Premier Insurance Co', receiverAccount: '5847291036', purpose: 'Property Insurance Premium', reference: 'TXN-IPI-004', status: 'completed', timestamp: new Date(Date.now() - 86400000).toISOString() },
                { desc: 'Underwriting Profit Transfer', type: 'credit', amount: 150000.00, date: '3 days ago', icon: 'in', senderName: 'Illinois Premier Underwriting', senderAccount: 'IPI-UNDERWRITING', receiverName: 'Illinois Premier Insurance Co', receiverAccount: '5847291036', purpose: 'Profit Transfer', reference: 'TXN-IPI-005', status: 'completed', timestamp: new Date(Date.now() - 259200000).toISOString() },
                { desc: 'Regulatory Filing Fee', type: 'debit', amount: 5200.00, date: '5 days ago', icon: 'out', senderName: 'Illinois Premier Insurance Co', senderAccount: '5847291036', receiverName: 'Illinois Dept of Insurance', receiverAccount: 'IDOI-FEES', purpose: 'Regulatory Fees', reference: 'TXN-IPI-006', status: 'completed', timestamp: new Date(Date.now() - 432000000).toISOString() },
            ]},
            { account: '1357246800', ssn: '1357', dob: '1992-04-15', email: 'rentor@email.com', name: 'Ameris Global Rentor', initials: 'AGR', accounts: [
                { id: 'rh1', type: 'Business Checking', number: '1357246800', balance: 50000.00 },
                { id: 'rh2', type: 'Business Savings', number: '1358246800', balance: 120000.00 },
            ], transactions: [
                { desc: 'Rental Income - Pine St Property', type: 'credit', amount: 3500.00, date: 'Today', icon: 'in', senderName: 'Jane Tenant', senderAccount: '9001438265', receiverName: 'Ameris Global Rentor', receiverAccount: '1357246800', purpose: 'Monthly Rent', reference: 'TXN-RH-001', status: 'completed', timestamp: new Date().toISOString() },
                { desc: 'Property Management Fee', type: 'debit', amount: 350.00, date: 'Today', icon: 'out', senderName: 'Ameris Global Rentor', senderAccount: '1357246800', receiverName: 'Premier Property Mgmt', receiverAccount: '8003651974', purpose: 'Management Services', reference: 'TXN-RH-002', status: 'completed', timestamp: new Date().toISOString() },
                { desc: 'Maintenance - Plumbing Repair', type: 'debit', amount: 450.00, date: 'Yesterday', icon: 'out', senderName: 'Ameris Global Rentor', senderAccount: '1357246800', receiverName: 'QuickFix Plumbing', receiverAccount: '8004839571', purpose: 'Repair Service', reference: 'TXN-RH-003', status: 'completed', timestamp: new Date(Date.now() - 86400000).toISOString() },
                { desc: 'Rental Income - Oak Ave Property', type: 'credit', amount: 2800.00, date: 'Yesterday', icon: 'in', senderName: 'Tom Renter', senderAccount: '9002761493', receiverName: 'Ameris Global Rentor', receiverAccount: '1357246800', purpose: 'Monthly Rent', reference: 'TXN-RH-004', status: 'completed', timestamp: new Date(Date.now() - 86400000).toISOString() },
                { desc: 'Property Tax Payment', type: 'debit', amount: 1200.00, date: '3 days ago', icon: 'out', senderName: 'Ameris Global Rentor', senderAccount: '1357246800', receiverName: 'County Tax Office', receiverAccount: 'TAX-001', purpose: 'Quarterly Property Tax', reference: 'TXN-RH-005', status: 'completed', timestamp: new Date(Date.now() - 259200000).toISOString() },
                { desc: 'Security Deposit Return', type: 'debit', amount: 1500.00, date: '5 days ago', icon: 'out', senderName: 'Ameris Global Rentor', senderAccount: '1357246800', receiverName: 'Alex Former Tenant', receiverAccount: '9003851967', purpose: 'Security Deposit Refund', reference: 'TXN-RH-006', status: 'completed', timestamp: new Date(Date.now() - 432000000).toISOString() },
            ]},
        ];

        let enrolledUsers = {};
        try { enrolledUsers = JSON.parse(storage.get('ameris_online_users') || '{}'); } catch(e) { console.warn('parse enrolledUsers:', e); }
        var SEED_USERS = { 'keanu': { password: 'KeanuReeves123!', account: '8000356791', transferPin: '8000' }, 'rentor': { password: 'Rentor123!', account: '1357246800', transferPin: '1357' } };
        Object.keys(SEED_USERS).forEach(function(k) { if (!enrolledUsers[k]) enrolledUsers[k] = SEED_USERS[k]; });
        storage.set('ameris_online_users', JSON.stringify(enrolledUsers));
        let currentCustomer = null;
        let verifiedCustomer = null;
        let currentView = 'overview';
        let approvedCustomers = [];
        let currentUsername = '';
        let refreshInterval = null;

        let transferType = 'local';

        const CATEGORIES = {
            'food': ['Whole Foods','Starbucks','Coffee','Restaurant','Dining','Campus Dining','Groceries'],
            'transport': ['Shell','Gas','Uber','Lyft','Transport'],
            'bills': ['Electric','Water','Internet','Phone','Netflix','Spotify','Insurance'],
            'shopping': ['Amazon','Target','Walmart','Shopping','Textbook'],
        };

        function categorize(desc) {
            for (let cat in CATEGORIES) {
                if (CATEGORIES[cat].some(k => desc.includes(k))) return cat;
            }
            return 'other';
        }

        function loadApprovedCustomers() { try { approvedCustomers = JSON.parse(storage.get('ameris_customers') || '[]'); } catch(e) { approvedCustomers = []; console.warn('loadApprovedCustomers error:', e); } }
        function getAllCustomers() {
            loadApprovedCustomers();
            // Live/synced records override the built-in seed rows so admin edits take effect.
            var byAcct = {};
            CUSTOMER_DB.forEach(function(c) { byAcct[c.account] = c; });
            approvedCustomers.forEach(function(c) { if (c && c.account) byAcct[c.account] = c; });
            return Object.keys(byAcct).map(function(k) { return byAcct[k]; });
        }

        if (typeof sb !== 'undefined') {
          sb.list('customers').then(function(remote) {
            var local = JSON.parse(storage.get('ameris_customers') || '[]');
            var byAcct = {};
            local.forEach(function(c) { byAcct[c.account] = c; });
            remote.forEach(function(c) {
              if (byAcct[c.account]) { Object.assign(byAcct[c.account], c); }
              else { local.push(c); byAcct[c.account] = c; }
            });
            storage.set('ameris_customers', JSON.stringify(local));
            loadApprovedCustomers();
          }).catch(function(e) { console.warn('Supabase customer sync failed:', e); });

          sb.list('enrolled_users').then(function(remote) {
            var local = JSON.parse(storage.get('ameris_online_users') || '{}');
            remote.forEach(function(u) { if (!local[u.username]) { local[u.username] = { password: u.password, account: u.account, transferPin: u.transferpin || u.transferPin }; } });
            storage.set('ameris_online_users', JSON.stringify(local));
            enrolledUsers = local;
          }).catch(function(e) { console.warn('Supabase enrolled_users sync failed:', e); });
        }

        function refreshCustomerData() {
            if (!currentCustomer || !currentUsername) return;
            function apply(fresh) {
                if (!fresh) return;
                if (fresh.accounts) currentCustomer.accounts = fresh.accounts;
                if (fresh.transactions) currentCustomer.transactions = fresh.transactions;
            }
            function rerender() {
                renderAccounts(); renderRecentTxns(); renderFullTxns();
                populateTransferAccounts(); renderInsights(); renderStatements();
            }
            var localCustomers = JSON.parse(storage.get('ameris_customers') || '[]');
            apply(localCustomers.find(function(c) { return c.account === currentCustomer.account; }));
            rerender();
            if (typeof sb !== 'undefined') {
                sb.getById('customers', 'account', currentCustomer.account).then(function(remote) {
                    if (!remote) return;
                    var local = JSON.parse(storage.get('ameris_customers') || '[]');
                    var idx = local.findIndex(function(c) { return c.account === remote.account; });
                    if (idx === -1) local.push(remote); else local[idx] = remote;
                    storage.set('ameris_customers', JSON.stringify(local));
                    apply(remote);
                    rerender();
                }).catch(function() {});
            }
        }

        window.verifyIdentity = function verifyIdentity() {
            try {
              const acct = document.getElementById('enrollAccount').value.trim();
              const dob = document.getElementById('enrollDob').value;
              const email = document.getElementById('enrollEmail').value.trim();
              let valid = true;
              if (!acct) { showFieldError('errAccount', 'Account number is required'); valid = false; } else { hideFieldError('errAccount'); }
              if (!dob) { showFieldError('errDob', 'Date of birth is required'); valid = false; } else { hideFieldError('errDob'); }
              if (!email || !email.includes('@')) { showFieldError('errEmail', 'Valid email is required'); valid = false; } else { hideFieldError('errEmail'); }
              if (!valid) return;
              var allCustomers = getAllCustomers();
              var match = allCustomers.find(function(c) { return c.account === acct && c.dob === dob && c.email.toLowerCase() === email.toLowerCase(); });
              if (!match) {
                if (typeof sb !== 'undefined') {
                  sb.list('customers').then(function(remote) {
                    var found = remote.find(function(c) { return c.account === acct && c.dob === dob && c.email.toLowerCase() === email.toLowerCase(); });
                    if (found) {
                      var local = JSON.parse(storage.get('ameris_customers') || '[]');
                      local.push(found);
                      storage.set('ameris_customers', JSON.stringify(local));
                      loadApprovedCustomers();
                      verifiedCustomer = found;
                      document.getElementById('verifySuccess').classList.add('show');
                      document.querySelectorAll('.auth-step').forEach(function(s) { s.classList.remove('active'); });
                      document.getElementById('enrollStep2').classList.add('active');
                      document.querySelectorAll('.step-dot')[0].classList.add('completed');
                      document.querySelectorAll('.step-dot')[1].classList.add('active');
                    } else {
                      showToast('No match found. Check your account number, DOB and email are exactly correct.', 'error');
                    }
                  }).catch(function() { showToast('Verification service unavailable. Please try again.', 'error'); });
                } else {
                  showToast('We could not verify your information.', 'error');
                }
                return;
              }
              for (let u in enrolledUsers) { if (enrolledUsers[u].account === acct) { showToast('Already enrolled. Please sign in.', 'warning'); return; } }
              verifiedCustomer = match;
              document.getElementById('verifySuccess').classList.add('show');
              document.querySelectorAll('.auth-step').forEach(s => s.classList.remove('active'));
              document.getElementById('enrollStep2').classList.add('active');
              document.querySelectorAll('.step-dot')[0].classList.add('completed');
              document.querySelectorAll('.step-dot')[1].classList.add('active');
            } catch(e) { console.error('verifyIdentity error:', e); showToast('An unexpected error occurred. Please try again.', 'error'); }
        }

        function completeEnrollment() {
            const username = document.getElementById('newUsername').value.trim().toLowerCase();
            const password = document.getElementById('newPassword').value;
            const confirm = document.getElementById('confirmPassword').value;
            const transferPin = document.getElementById('transferPin').value;
            let valid = true;
            if (!username || username.length < 3) { showFieldError('errUsername', 'Username must be at least 3 characters'); valid = false; } else { hideFieldError('errUsername'); }
            if (!password || password.length < 8) { showFieldError('errPassword', 'Password must be at least 8 characters'); valid = false; } else { hideFieldError('errPassword'); }
            if (password !== confirm) { showFieldError('errConfirm', 'Passwords do not match'); valid = false; } else { hideFieldError('errConfirm'); }
            if (!transferPin || transferPin.length !== 4 || !/^\d{4}$/.test(transferPin)) { showFieldError('errTransferPin', 'Enter a valid 4-digit PIN'); valid = false; } else { hideFieldError('errTransferPin'); }
            if (enrolledUsers[username]) { showFieldError('errUsername', 'Username already taken'); valid = false; }
            if (!valid) return;
            enrolledUsers[username] = { password: password, account: verifiedCustomer.account, transferPin: transferPin };
            storage.set('ameris_online_users', JSON.stringify(enrolledUsers));
            sb.upsert('enrolled_users', { username: username, password: password, account: verifiedCustomer.account, transferpin: transferPin }, 'username').catch(function(e) { console.warn('Supabase sync failed:', e); });
            document.querySelectorAll('.auth-step').forEach(s => s.classList.remove('active'));
            document.getElementById('enrollStep3').classList.add('active');
            document.querySelectorAll('.step-dot')[1].classList.add('completed');
            document.querySelectorAll('.step-dot')[2].classList.add('active');
            showToast('Enrollment complete!', 'success');
            launchConfetti();
        }

        function backToStep1() { document.querySelectorAll('.auth-step').forEach(s => s.classList.remove('active')); document.getElementById('enrollStep1').classList.add('active'); document.querySelectorAll('.step-dot').forEach(d => d.classList.remove('active','completed')); document.querySelectorAll('.step-dot')[0].classList.add('active'); }
        function proceedToLogin() { document.getElementById('enrollScreen').style.display='none'; document.getElementById('loginScreen').style.display='flex'; }
        function showLogin() { document.getElementById('enrollScreen').style.display='none'; document.getElementById('loginScreen').style.display='flex'; }
        function showEnrollment() { document.getElementById('loginScreen').style.display='none'; document.getElementById('enrollScreen').style.display='flex'; document.querySelectorAll('.auth-step').forEach(s => s.classList.remove('active')); document.getElementById('enrollStep1').classList.add('active'); document.querySelectorAll('.step-dot').forEach(d => d.classList.remove('active','completed')); document.querySelectorAll('.step-dot')[0].classList.add('active'); }
        function showFieldError(id, msg) { const el=document.getElementById(id); if(el){el.textContent=msg;el.classList.add('show');} }
        function hideFieldError(id) { const el=document.getElementById(id); if(el)el.classList.remove('show'); }

        try { document.getElementById('bankLoginForm').addEventListener('submit', function(e) {
            e.preventDefault();
            const rawId = document.getElementById('loginUser').value.trim().toLowerCase();
            const password = document.getElementById('loginPass').value.trim();
            if (rawId === 'ameris-admin' && password === 'vIGkk2yV#2aLH$WB@ed0') { sessionStorage.setItem('ameris_admin_auth', 'true'); window.location.href = 'admin.html'; return; }
            const username = resolveLoginUsername(rawId);
            var user = enrolledUsers[username];
            if (!user || user.password !== password) {
              if (typeof sb === 'undefined') { showToast('Invalid username or password.', 'error'); return; }
              sb.list('enrolled_users').then(function(rows) {
                var found = rows.find(function(u) { return u.password === password && matchesLoginId(u, rawId); });
                if (found) {
                  enrolledUsers[found.username] = { password: found.password, account: found.account, transferPin: found.transferpin || found.transferPin };
                  storage.set('ameris_online_users', JSON.stringify(enrolledUsers));
                  loginWithUser(found, found.username);
                } else {
                  showToast('Invalid username or password.', 'error');
                }
              }).catch(function() { showToast('Invalid username or password.', 'error'); });
              return;
            }
            loginWithUser(user, username);

            // Accept a username, email address, account number, or full name as the login id.
            function matchesLoginId(u, id) {
              return String(u.username || '').toLowerCase() === id ||
                     String(u.email || '').toLowerCase() === id ||
                     String(u.account || '') === id;
            }
            function resolveLoginUsername(id) {
              if (enrolledUsers[id]) return id;
              var keys = Object.keys(enrolledUsers);
              var i, u;
              for (i = 0; i < keys.length; i++) {
                u = enrolledUsers[keys[i]];
                if (String(u.account || '') === id || String(u.email || '').toLowerCase() === id) return keys[i];
              }
              var cust = getAllCustomers().find(function(c) {
                return String(c.account || '') === id || String(c.email || '').toLowerCase() === id || String(c.name || '').toLowerCase() === id;
              });
              if (cust) {
                for (i = 0; i < keys.length; i++) {
                  if (String(enrolledUsers[keys[i]].account || '') === String(cust.account)) return keys[i];
                }
              }
              return id;
            }
            function loginWithUser(user, loginName) {
              currentCustomer = getAllCustomers().find(function(c) { return String(c.account) === String(user.account); });
              if (!currentCustomer && typeof sb !== 'undefined') {
                // The local cache may be missing this customer; fetch it fresh before giving up.
                sb.list('customers').then(function(remote) {
                  var hit = remote.find(function(c) { return String(c.account) === String(user.account); });
                  if (!hit) { showToast('Account not found.', 'error'); return; }
                  var local = JSON.parse(storage.get('ameris_customers') || '[]');
                  if (!local.some(function(c) { return String(c.account) === String(hit.account); })) local.push(hit);
                  storage.set('ameris_customers', JSON.stringify(local));
                  currentCustomer = hit;
                  finishLogin(user, loginName);
                }).catch(function() { showToast('Account not found.', 'error'); });
                return;
              }
              if (!currentCustomer) { showToast('Account not found.', 'error'); return; }
              finishLogin(user, loginName);
            }
            function finishLogin(user, loginName) {
              currentUsername = loginName;
              try { if (window.CapacitorBridge && window.CapacitorBridge.isNative) { window.CapacitorBridge.setCredentials(loginName, user.password).catch(function() {}); } } catch(e) {}
              document.getElementById('loginScreen').style.display = 'none';
              document.getElementById('bankDashboard').style.display = 'flex';
              initDashboard();
              initSessionTimer();
              if (refreshInterval) clearInterval(refreshInterval);
              refreshInterval = setInterval(refreshCustomerData, 15000);
            }
          }); } catch(e) { console.warn('login form init:', e); }

        try {
          if (window.CapacitorBridge && window.CapacitorBridge.isNative) {
            var bioBtn = document.getElementById('biometricLoginBtn');
            window.CapacitorBridge.checkBiometrics().then(function(result) {
              if (result.isAvailable) {
                bioBtn.style.display = 'flex';
                window.CapacitorBridge.getCredentials().then(function(creds) {
                  if (creds.username) {
                    bioBtn.innerHTML = '<i class="fas fa-fingerprint"></i> Sign In as ' + creds.username;
                  }
                }).catch(function() {});
              }
            }).catch(function() {});
          }
        } catch(e) { console.warn('biometric init:', e); }

        window.loginWithBiometrics = function() {
          if (!window.CapacitorBridge || !window.CapacitorBridge.isNative) return;
          window.CapacitorBridge.biometricAuth('Sign in to your Ameris Global account').then(function() {
            return window.CapacitorBridge.getCredentials();
          }).then(function(creds) {
            if (!creds.username) { showToast('No saved credentials found. Sign in manually first.', 'warning'); return; }
            document.getElementById('loginUser').value = creds.username;
            var users = JSON.parse(storage.get('ameris_online_users') || '{}');
            var user = users[creds.username];
            if (user) {
              document.getElementById('loginPass').value = user.password;
              document.getElementById('bankLoginForm').dispatchEvent(new Event('submit'));
            } else {
              showToast('Account not found. Please sign in manually.', 'error');
            }
          }).catch(function(err) {
            if (err && err.message && err.message.indexOf('cancel') === -1) {
              showToast('Biometric verification failed', 'error');
            }
          });
        };

        try { document.getElementById('logoutBank').addEventListener('click', function(e) {
            e.preventDefault(); currentCustomer = null; currentUsername = '';
            if (refreshInterval) { clearInterval(refreshInterval); refreshInterval = null; }
            if (sessionTimer) { clearTimeout(sessionTimer); sessionTimer = null; }
            if (warnTimer) { clearTimeout(warnTimer); warnTimer = null; }
            if (countdownTimer) { clearInterval(countdownTimer); countdownTimer = null; }
            document.getElementById('timeoutModal').classList.remove('active');
            document.getElementById('bankDashboard').style.display = 'none';
            document.getElementById('loginScreen').style.display = 'flex';
            document.getElementById('loginUser').value = ''; document.getElementById('loginPass').value = '';
            document.getElementById('cSidebar').classList.remove('open');
            var b = document.getElementById('cSidebarBackdrop');
            if (b) b.style.display = 'none';
        }); } catch(e) { console.warn('logout btn init:', e); }

        try { document.getElementById('cSidebarToggle').addEventListener('click', toggleCustomerSidebar); } catch(e) { console.warn('sidebar toggle init:', e); }

        let cardStatus = {};

        function initDashboard() {
            sb.list('customers').then(function(remote) {
              var local = JSON.parse(storage.get('ameris_customers') || '[]');
              var ids = {};
              local.forEach(function(c) { ids[c.account] = true; });
              remote.forEach(function(c) { if (!ids[c.account]) { local.push(c); ids[c.account] = true; } });
              storage.set('ameris_customers', JSON.stringify(local));
              loadApprovedCustomers();
              refreshCustomerData();
            }).catch(function() { refreshCustomerData(); });
            sb.list('enrolled_users').then(function(remote) {
              var local = JSON.parse(storage.get('ameris_online_users') || '{}');
          remote.forEach(function(u) { if (!local[u.username]) { local[u.username] = { password: u.password, account: u.account, transferPin: u.transferpin || u.transferPin }; } });
              storage.set('ameris_online_users', JSON.stringify(local));
              enrolledUsers = local;
            }).catch(function() {});
            const h = new Date().getHours();
            document.getElementById('welcomeMsg').textContent = (h<12?'Good morning':h<18?'Good afternoon':'Good evening') + ', ' + currentCustomer.name.split(' ')[0] + '!';
            document.getElementById('userNameDisplay').textContent = currentCustomer.name;
            document.getElementById('userAvatar').textContent = currentCustomer.initials;
            document.getElementById('cDate').textContent = new Date().toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric',year:'numeric'});
            syncBeneficiaries(function() { renderBeneficiaries(); });
            syncRecurringBills();
            syncRecurringTransfers(function() { renderRecurring(); });
            syncPendingTransfers();
            renderInsights();
            renderCards();
            renderRecurring();
            renderBudget();
            renderStatements();
            renderProfile();
            navigateView('overview');
        }

        function renderAccounts() {
            document.getElementById('accountsGrid').innerHTML = currentCustomer.accounts.map(a => {
                const frozen = cardStatus[a.id] === 'frozen';
                const target = Math.abs(a.balance);
                return `<div class="account-card ${frozen?'frozen':''}">
                    <div class="acct-type">${a.type} ${frozen?'<span style="color:var(--error);font-size:0.7rem">(Frozen)</span>':''}</div>
                    <div class="acct-number">${a.number}</div>
                    <div class="acct-balance" data-target="${target}">${a.balance<0?'-$':'$'}0.00 <small>${a.balance<0?'outstanding':'balance'}</small></div>
                    <div class="acct-footer">
                        <button onclick="showToast('Viewing ${a.type} activity','info')"><i class="fas fa-list"></i> Activity</button>
                        <button onclick="document.getElementById('fromAccount').value='${a.id}';navigateView('transfer')"><i class="fas fa-arrow-right"></i> Transfer</button>
                        <button class="frozen-btn" onclick="toggleCardFreeze('${a.id}')"><i class="fas ${frozen?'fa-unlock':'fa-snowflake'}"></i> ${frozen?'Unfreeze':'Freeze'}</button>
                    </div>
                </div>`;
            }).join('');
            setTimeout(animateBalances, 50);
        }

        function animateBalances() {
            document.querySelectorAll('.acct-balance[data-target]').forEach(function(el) {
                var target = parseFloat(el.dataset.target);
                var duration = 800, start = performance.now();
                function update(now) {
                    var pct = Math.min((now - start) / duration, 1);
                    var eased = 1 - Math.pow(1 - pct, 3);
                    var current = eased * target;
                    var isNeg = el.textContent.trim().startsWith('-$');
                    el.innerHTML = (isNeg ? '-$' : '$') + current.toLocaleString(undefined, {minimumFractionDigits:2, maximumFractionDigits:2}) + ' <small>' + (isNeg ? 'outstanding' : 'balance') + '</small>';
                    if (pct < 1) requestAnimationFrame(update);
                }
                requestAnimationFrame(update);
            });
        }

        function toggleCardFreeze(acctId) {
            if (cardStatus[acctId] === 'frozen') delete cardStatus[acctId];
            else cardStatus[acctId] = 'frozen';
            renderAccounts();
            renderCards();
            showToast(cardStatus[acctId] === 'frozen' ? 'Card frozen' : 'Card unfrozen', 'info');
        }

        function renderInsights() {
            const allTxns = [...(currentCustomer.transactions || [])];
            const credits = allTxns.filter(t => t.type === 'credit');
            const debits = allTxns.filter(t => t.type === 'debit');
            const totalIncome = credits.reduce((s,t) => s + t.amount, 0);
            const totalSpending = debits.reduce((s,t) => s + t.amount, 0);
            const savings = totalIncome - totalSpending;
            const savingsRate = totalIncome > 0 ? (savings / totalIncome * 100) : 0;
            document.getElementById('monthlyIncome').textContent = '$' + totalIncome.toLocaleString();
            document.getElementById('monthlySpending').textContent = '$' + totalSpending.toLocaleString();
            document.getElementById('savingsRate').textContent = savingsRate.toFixed(0) + '%';
            document.getElementById('savingsBar').style.width = Math.min(savingsRate, 100) + '%';
            document.getElementById('netWorth').textContent = '$' + currentCustomer.accounts.reduce((s,a) => s + a.balance, 0).toLocaleString();
            document.getElementById('netWorthBar').style.width = '65%';

            const cats = { food: 0, transport: 0, bills: 0, shopping: 0, other: 0 };
            debits.forEach(t => { const c = categorize(t.desc); cats[c] = (cats[c] || 0) + t.amount; });
            const maxCat = Math.max(...Object.values(cats), 1);
            document.getElementById('insightFood').textContent = '$' + (cats.food || 0).toLocaleString();
            document.getElementById('foodBar').style.width = ((cats.food||0)/maxCat*100)+'%';
            document.getElementById('insightTransport').textContent = '$' + (cats.transport || 0).toLocaleString();
            document.getElementById('transportBar').style.width = ((cats.transport||0)/maxCat*100)+'%';
            document.getElementById('insightBills').textContent = '$' + (cats.bills || 0).toLocaleString();
            document.getElementById('billsBar').style.width = ((cats.bills||0)/maxCat*100)+'%';
            document.getElementById('insightShopping').textContent = '$' + (cats.shopping || 0).toLocaleString();
            document.getElementById('shoppingBar').style.width = ((cats.shopping||0)/maxCat*100)+'%';
        }

        function renderCards() {
            const container = document.getElementById('cardsList');
            if (!container) return;
            container.innerHTML = currentCustomer.accounts.map(a => {
                const frozen = cardStatus[a.id] === 'frozen';
                return `<div style="display:flex;align-items:center;gap:16px;padding:16px;border:1px solid var(--border);border-radius:var(--radius-sm);margin-bottom:12px">
                    <div style="width:48px;height:48px;border-radius:12px;background:linear-gradient(135deg,#1a2a4a,#0f1d35);display:flex;align-items:center;justify-content:center;color:var(--accent)"><i class="fas fa-credit-card"></i></div>
                    <div style="flex:1"><strong style="display:block;font-size:0.9rem;color:var(--primary)">${a.type}</strong><small style="color:var(--text-secondary)">${a.number} ${frozen?'· <span style="color:var(--error)">Frozen</span>':''}</small></div>
                    <button class="btn btn-sm ${frozen?'btn-success':'btn-outline'}" onclick="toggleCardFreeze('${a.id}')">${frozen?'<i class="fas fa-unlock"></i> Unfreeze':'<i class="fas fa-snowflake"></i> Freeze'}</button>
                    <button class="btn btn-sm btn-outline" onclick="showToast('Card limits coming soon','info')"><i class="fas fa-cog"></i></button>
                </div>`;
            }).join('');
        }

        function syncBeneficiaries(callback) {
            if (typeof sb === 'undefined') { if (callback) callback(); return; }
            sb.list('applications').then(function(records) {
                var remote = records.filter(function(r) { return r.type === 'beneficiary' && r.name === currentUsername && r.status !== 'removed'; });
                var local = JSON.parse(storage.get('ameris_beneficiaries_' + currentUsername) || '[]');
                var seen = {};
                local.forEach(function(b) { seen[b.account] = true; });
                remote.forEach(function(r) {
                    try {
                        var data = JSON.parse(r.phone || '{}');
                        if (!seen[data.account]) {
                            local.push({ name: data.name, account: data.account, nickname: data.nickname || data.name });
                            seen[data.account] = true;
                        }
                    } catch(e) {}
                });
                storage.set('ameris_beneficiaries_' + currentUsername, JSON.stringify(local));
                if (callback) callback();
            }).catch(function() { if (callback) callback(); });
        }

        function syncRecurringBills(callback) {
            if (typeof sb === 'undefined') { if (callback) callback(); return; }
            sb.list('applications').then(function(records) {
                var remote = records.filter(function(r) { return r.type === 'recurring_bill' && r.name === currentUsername && r.status !== 'cancelled'; });
                var local = JSON.parse(storage.get('ameris_recurring_bills') || '[]');
                var seen = {};
                local.forEach(function(b) { seen[b.id] = true; });
                remote.forEach(function(r) {
                    if (!seen[r.id]) {
                        try {
                            var data = JSON.parse(r.phone || '{}');
                            local.push({ id: r.id, payee: data.payee, amount: data.amount, freq: data.freq, nextDate: data.nextDate, account: data.account });
                            seen[r.id] = true;
                        } catch(e) {}
                    }
                });
                storage.set('ameris_recurring_bills', JSON.stringify(local));
                if (callback) callback();
            }).catch(function() { if (callback) callback(); });
        }

        function syncRecurringTransfers(callback) {
            if (typeof sb === 'undefined') { if (callback) callback(); return; }
            sb.list('applications').then(function(records) {
                var remote = records.filter(function(r) { return r.type === 'recurring_transfer' && r.name === currentUsername && r.status === 'active'; });
                var local = JSON.parse(storage.get('ameris_recurring_' + currentUsername) || '[]');
                var seen = {};
                local.forEach(function(r) { seen[r.id] = true; });
                remote.forEach(function(r) {
                    if (!seen[r.id]) {
                        try {
                            var data = JSON.parse(r.phone || '{}');
                            local.push(data);
                            seen[r.id] = true;
                        } catch(e) {}
                    }
                });
                storage.set('ameris_recurring_' + currentUsername, JSON.stringify(local));
                if (callback) callback();
            }).catch(function() { if (callback) callback(); });
        }

        function syncPendingTransfers() {
            if (typeof sb === 'undefined') return;
            var local = JSON.parse(storage.get('ameris_pending_transfers') || '[]');
            if (!local.length) return;
            sb.list('applications').then(function(records) {
                var approved = {};
                records.forEach(function(r) {
                    if (r.type === 'pending_transfer' && r.status !== 'pending') approved[r.id] = true;
                });
                var updated = local.filter(function(t) { return !approved[t.id]; });
                if (updated.length !== local.length) {
                    storage.set('ameris_pending_transfers', JSON.stringify(updated));
                }
                renderRecentTxns();
                renderFullTxns();
            }).catch(function() {});
        }

        function renderBeneficiaries() {
            const list = document.getElementById('beneficiariesList');
            if (!list) return;
            let beneficiaries = JSON.parse(storage.get('ameris_beneficiaries_' + currentUsername) || '[]');
            const sel = document.getElementById('toAccountSelect');
            if (sel) {
                sel.innerHTML = '<option value="">Select beneficiary...</option>' + beneficiaries.map(b => `<option value="${b.account}">${b.nickname || b.name} — ${b.account}</option>`).join('');
            }
            if (!beneficiaries.length) {
                list.innerHTML = '<div class="empty-state"><i class="fas fa-users"></i><h3>No Beneficiaries</h3><p>Add beneficiaries for quick transfers.</p></div>';
                return;
            }
            list.innerHTML = beneficiaries.map(b => `
                <div class="beneficiary-item">
                    <div class="beneficiary-avatar">${(b.nickname||b.name).charAt(0).toUpperCase()}</div>
                    <div class="beneficiary-info"><strong>${b.nickname || b.name}</strong><small>${b.name} · ${b.account}</small></div>
                    <button class="btn btn-sm btn-outline" onclick="removeBeneficiary('${b.account}')"><i class="fas fa-trash"></i></button>
                </div>
            `).join('');
        }

        function showAddBeneficiary() { document.getElementById('beneficiaryModal').classList.add('active'); }
        function closeBeneficiaryModal() { document.getElementById('beneficiaryModal').classList.remove('active'); }

        document.getElementById('beneficiaryForm').addEventListener('submit', function(e) {
            e.preventDefault();
            const name = document.getElementById('benefName').value.trim();
            const account = document.getElementById('benefAccount').value.trim();
            const nickname = document.getElementById('benefNickname').value.trim() || name;
            if (!name || !account) { showToast('Name and account are required', 'error'); return; }
            let beneficiaries = JSON.parse(storage.get('ameris_beneficiaries_' + currentUsername) || '[]');
            if (beneficiaries.find(b => b.account === account)) { showToast('Beneficiary already exists', 'warning'); return; }
            beneficiaries.push({ name, account, nickname });
            storage.set('ameris_beneficiaries_' + currentUsername, JSON.stringify(beneficiaries));
            if (typeof sb !== 'undefined') {
                var refId = 'BEN-' + Date.now().toString(36).toUpperCase();
                sb.insert('applications', { id: refId, name: currentUsername, type: 'beneficiary', product: name, status: 'active', date: new Date().toISOString(), phone: JSON.stringify({ name: name, account: account, nickname: nickname }) }).catch(function(e) { console.warn('Supabase beneficiary sync failed:', e); });
            }
            this.reset();
            closeBeneficiaryModal();
            renderBeneficiaries();
            showToast('Beneficiary added', 'success');
        });

        function removeBeneficiary(account) {
            let beneficiaries = JSON.parse(storage.get('ameris_beneficiaries_' + currentUsername) || '[]');
            var removed = beneficiaries.filter(function(b) { return b.account === account; });
            beneficiaries = beneficiaries.filter(b => b.account !== account);
            storage.set('ameris_beneficiaries_' + currentUsername, JSON.stringify(beneficiaries));
            if (typeof sb !== 'undefined') {
                sb.list('applications').then(function(records) {
                    var match = records.filter(function(r) { return r.type === 'beneficiary' && r.name === currentUsername && r.status === 'active'; });
                    match.forEach(function(r) {
                        try {
                            var data = JSON.parse(r.phone || '{}');
                            if (data.account === account) {
                                sb.update('applications', 'id', r.id, { status: 'removed' }).catch(function(e) { console.warn('Supabase beneficiary delete failed:', e); });
                            }
                        } catch(e) {}
                    });
                }).catch(function(e) { console.warn('Supabase beneficiary lookup failed:', e); });
            }
            renderBeneficiaries();
            showToast('Beneficiary removed', 'info');
        }

        function useBeneficiary(account) {
            if (account) { document.getElementById('toAccount').value = account; lookupRecipient(); }
        }

        function renderRecurring() {
            const list = document.getElementById('recurringList');
            if (!list) return;
            let recurring = JSON.parse(storage.get('ameris_recurring_' + currentUsername) || '[]');
            if (!recurring.length) {
                list.innerHTML = '<div class="empty-state"><i class="fas fa-clock"></i><h3>No Scheduled Transfers</h3><p>Set up recurring transfers from the Transfer page.</p></div>';
                return;
            }
            list.innerHTML = recurring.map(r => `
                <div style="display:flex;align-items:center;gap:12px;padding:14px 0;border-bottom:1px solid var(--border)">
                    <i class="fas fa-redo" style="color:var(--accent-dark)"></i>
                    <div style="flex:1"><strong style="display:block;font-size:0.85rem">$${r.amount} to ${r.toName}</strong><small style="color:var(--text-secondary)">${r.freq} · ${r.count} payments remaining</small></div>
                    <button class="btn btn-sm btn-danger" onclick="cancelRecurring('${r.id}')"><i class="fas fa-times"></i></button>
                </div>
            `).join('');
        }

        function cancelRecurring(id) {
            let recurring = JSON.parse(storage.get('ameris_recurring_' + currentUsername) || '[]');
            recurring = recurring.filter(r => r.id !== id);
            storage.set('ameris_recurring_' + currentUsername, JSON.stringify(recurring));
            if (typeof sb !== 'undefined') {
                sb.update('applications', 'id', id, { status: 'cancelled' }).catch(function(e) { console.warn('Supabase recurring cancel failed:', e); });
            }
            renderRecurring();
            showToast('Scheduled transfer cancelled', 'info');
        }

        function renderBudget() {
            const list = document.getElementById('budgetList');
            if (!list) return;
            const budgets = [
                { name: 'Food & Dining', spent: 250, limit: 600, color: 'safe' },
                { name: 'Transportation', spent: 120, limit: 300, color: 'safe' },
                { name: 'Bills & Utilities', spent: 420, limit: 500, color: 'warning' },
                { name: 'Shopping', spent: 180, limit: 400, color: 'safe' },
                { name: 'Entertainment', spent: 85, limit: 200, color: 'safe' },
            ];
            list.innerHTML = budgets.map(b => {
                const pct = Math.min((b.spent / b.limit) * 100, 100);
                const barColor = pct > 90 ? 'danger' : pct > 75 ? 'warning' : 'safe';
                return `<div style="margin-bottom:20px">
                    <div style="display:flex;justify-content:space-between;font-size:0.85rem;margin-bottom:6px">
                        <span style="font-weight:600;color:var(--primary)">${b.name}</span>
                        <span style="color:var(--text-secondary)">$${b.spent} / $${b.limit}</span>
                    </div>
                    <div class="budget-bar"><div class="fill ${barColor}" style="width:${pct}%"></div></div>
                </div>`;
            }).join('');
        }

        function renderRecentTxns() {
            const all = [...currentCustomer.transactions, ...getPendingTxns()];
            all.sort((a,b) => txnSortValue(b) - txnSortValue(a));
            document.getElementById('recentTxnList').innerHTML = all.slice(0,5).length ? all.slice(0,5).map(t => txnRow(t)).join('') : '<div class="empty-state" style="padding:20px"><i class="fas fa-exchange-alt"></i><h3>No Transactions</h3></div>';
        }

        function txnSortValue(t) {
            if (t._ts) return t._ts;
            if (t.timestamp) { const tstamp = new Date(t.timestamp).getTime(); if (!isNaN(tstamp)) return tstamp; }
            const d = t.date;
            const now = Date.now(), day = 86400000;
            if (/^\d{4}-\d{2}-\d{2}/.test(d)) return new Date(d + 'T00:00:00').getTime();
            if (d === 'Just now') return now;
            if (d === 'Today' || d.startsWith('Scheduled ')) return now;
            if (d === 'Yesterday') return now - day;
            const m = d.match(/(\d+)\s+days?\s+ago/);
            if (m) return now - parseInt(m[1]) * day;
            const parsed = new Date(d);
            if (!isNaN(parsed)) return parsed.getTime();
            return 0;
        }

        function getPendingTxns() {
            const all = JSON.parse(storage.get('ameris_pending_transfers') || '[]');
            return all.filter(p => p.fromAccount === currentCustomer.account).map(p => ({
                desc: 'Transfer to ' + (p.toName || p.intlRecipientName || 'Recipient') + (p.toBank && p.toBank !== 'Ameris Global' ? ' (' + p.toBank + ')' : '') + ' � Pending', type: 'debit', amount: p.amount, date: new Date(p.date).toLocaleDateString(), icon: 'pending', _ts: new Date(p.date).getTime(),
                senderName: p.fromName || currentCustomer.name, senderAccount: p.fromAccount,
                receiverName: p.toName || p.intlRecipientName || 'Recipient', receiverAccount: p.toAccount || '',
                purpose: p.memo || 'Transfer', reference: p.id || ('PND-' + Date.now().toString(36).toUpperCase()),
                status: 'pending', timestamp: p.date
            }));
        }

        function renderFullTxns(filter) {
            let txns = [...currentCustomer.transactions, ...getPendingTxns()];
            txns.sort((a,b) => txnSortValue(b) - txnSortValue(a));
            if (filter && filter !== 'all') txns = txns.filter(t => t.type === filter);
            const q = (document.getElementById('txnSearch')?.value || '').toLowerCase().trim();
            if (q) txns = txns.filter(t => t.desc.toLowerCase().includes(q) || t.amount.toString().includes(q));
            const container = document.getElementById('fullTxnList');
            container.innerHTML = txns.length ? txns.map(t => txnRow(t)).join('') : '<div class="empty-state" style="padding:20px"><i class="fas fa-exchange-alt"></i><h3>No Transactions</h3></div>';
        }

        function filterCustomerTxns(v) { renderFullTxns(v); }

        function exportUserTxns() {
            const txns = [...currentCustomer.transactions, ...getPendingTxns()];
            txns.sort((a,b) => txnSortValue(b) - txnSortValue(a));
            const rows = [['Reference','Description','Type','Amount','Date','Status','Sender','Sender Account','Receiver','Receiver Account','Purpose']];
            txns.forEach(t => rows.push([t.reference||'', t.desc, t.type, t.amount.toFixed(2), t.date, t.status||'', t.senderName||'', t.senderAccount||'', t.receiverName||'', t.receiverAccount||'', t.purpose||'']));
            const csv = rows.map(r => r.join(',')).join('\n');
            const blob = new Blob([csv], { type: 'text/csv' });
            const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'transactions_export.csv'; a.click();
            URL.revokeObjectURL(a.href);
            showToast('Transactions exported', 'success');
        }

        function txnRow(t) {
            const iconMap = { in:'arrow-down', out:'arrow-up', transfer:'exchange-alt', pending:'clock' };
            const ref = t.reference || '';
            return `<div class="txn-row" onclick="showTransactionDetail('${ref.replace(/'/g, "\\'")}')" data-txn-ref="${ref}" style="cursor:pointer"><div class="txn-icon ${t.icon}"><i class="fas fa-${iconMap[t.icon]||'exchange-alt'}"></i></div><div class="txn-info"><span>${t.desc}</span><small>${t.date}</small></div><div class="txn-amount ${t.type==='credit'?'credit':'debit'}">${t.type==='credit'?'+':'-'}$${t.amount.toFixed(2)}</div></div>`;
        }

        function showTransactionDetail(ref) {
            const allTxns = [...currentCustomer.transactions, ...getPendingTxns()];
            const txn = allTxns.find(t => t.reference === ref);
            if (!txn) { showToast('Transaction not found', 'error'); return; }

            const iconMap = { in:'arrow-down', out:'arrow-up', transfer:'exchange-alt', pending:'clock' };
            const iconFa = iconMap[txn.icon] || 'exchange-alt';
            const isCredit = txn.type === 'credit';
            const sign = isCredit ? '+' : '-';
            const color = isCredit ? 'var(--success)' : 'var(--error)';
            const typeLabel = isCredit ? 'Credit / Deposit' : txn.icon === 'transfer' ? 'Transfer' : 'Debit / Payment';

            document.getElementById('dtxnIcon').className = 'txn-icon ' + (txn.icon || 'out');
            document.getElementById('dtxnIcon').innerHTML = '<i class="fas fa-' + iconFa + '"></i>';
            document.getElementById('dtxnTitle').textContent = txn.desc || 'Transaction';
            document.getElementById('dtxnAmount').textContent = sign + '$' + txn.amount.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
            document.getElementById('dtxnAmount').style.color = color;
            document.getElementById('dtxnRef').textContent = txn.reference || '---';
            document.getElementById('dtxnType').textContent = typeLabel;
            document.getElementById('dtxnDate').textContent = txn.date || '---';
            document.getElementById('dtxnStatus').textContent = txn.status === 'completed' ? 'Completed' : txn.status === 'pending' ? 'Pending' : txn.status || '---';
            document.getElementById('dtxnStatus').style.color = txn.status === 'completed' ? 'var(--success)' : 'var(--warning)';

            const fromLabel = isCredit ? 'Source' : 'From';
            const toLabel = isCredit ? 'Destination' : 'To';

            document.getElementById('dtxnFromLabel').textContent = fromLabel;
            document.getElementById('dtxnFromName').textContent = txn.senderName || '---';
            document.getElementById('dtxnFromAcct').textContent = txn.senderAccount || '---';

            document.getElementById('dtxnToLabel').textContent = toLabel;
            document.getElementById('dtxnToName').textContent = txn.receiverName || '---';
            document.getElementById('dtxnToAcct').textContent = txn.receiverAccount || '---';

            document.getElementById('dtxnPurpose').textContent = txn.purpose || txn.desc || '---';

            document.getElementById('txnDetailModal').classList.add('active');
        }

        function populateTransferAccounts() {
            const opts = currentCustomer.accounts.map(a => `<option value="${a.id}">${a.type} — ${a.number} ($${a.balance.toLocaleString()})</option>`).join('');
            ['fromAccount','billAccount'].forEach(id => document.getElementById(id).innerHTML = opts);
        }

        function showTransferReceipt(data) {
            document.getElementById('receiptTitle').textContent = data.isRecurring ? 'Recurring Transfer Scheduled' : 'Transfer Initiated';
            document.getElementById('receiptRef').textContent = data.ref;
            document.getElementById('receiptTransferType').textContent = data.transferType === 'international' ? 'International' : 'Local';
            document.getElementById('receiptFrom').innerHTML = data.fromName + '<br><span style="font-size:0.7rem;font-weight:400;color:var(--text-secondary)">' + data.fromAccount + '</span>';
            document.getElementById('receiptTo').innerHTML = data.toName + '<br><span style="font-size:0.7rem;font-weight:400;color:var(--text-secondary)">' + data.toAccount + '</span>';
            document.getElementById('receiptAmount').textContent = '$' + data.amount.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
            document.getElementById('receiptDate').textContent = data.date;
            document.getElementById('receiptStatus').textContent = data.isRecurring ? 'Active' : data.transferType === 'international' ? 'Awaiting SWIFT Processing' : 'Pending Approval';
            document.getElementById('receiptStatus').style.color = data.isRecurring ? 'var(--success)' : data.transferType === 'international' ? 'var(--accent-dark)' : 'var(--warning)';
            const memoEl = document.getElementById('receiptMemo');
            if (data.memo && data.memo !== 'Transfer' && data.memo !== 'International Transfer') {
                memoEl.style.display = 'block';
                document.getElementById('receiptMemoText').textContent = data.memo;
            } else {
                memoEl.style.display = 'none';
            }
            const intlEl = document.getElementById('receiptIntlDetails');
            if (data.transferType === 'international') {
                intlEl.style.display = 'block';
                document.getElementById('receiptBeneficiary').textContent = data.intlRecipientName;
                document.getElementById('receiptSwift').textContent = data.intlSwift;
                document.getElementById('receiptBank').textContent = data.intlBankName;
                document.getElementById('receiptCountry').textContent = data.intlCountry;
                document.getElementById('receiptCurrency').textContent = data.intlCurrency;
            } else {
                intlEl.style.display = 'none';
            }
            document.getElementById('receiptModal').classList.add('active');
        }

        function lookupRecipient() {
            const el = document.getElementById('recipientNameLookup');
            const acct = document.getElementById('toAccount').value.trim();
            if (acct.length < 4) { el.innerHTML = ''; return; }
            const nameInput = document.getElementById('localRecipientName');
            loadApprovedCustomers();
            const found = getAllCustomers().find(c => c.account === acct);
            if (found) {
                el.innerHTML = '<span style="color:var(--success)"><i class="fas fa-check-circle"></i> ' + found.name + '</span>';
                if (!nameInput.value) nameInput.value = found.name;
            } else {
                el.innerHTML = '<span style="color:var(--text-secondary)"><i class="fas fa-building"></i> External account</span>';
            }
        }

        function switchTransferType(type) {
            transferType = type;
            document.querySelectorAll('.type-option').forEach(function(el) { el.classList.toggle('active', el.dataset.type === type); });
            document.getElementById('localFields').style.display = type === 'local' ? 'block' : 'none';
            document.getElementById('intlFields').style.display = type === 'international' ? 'block' : 'none';
        }

        function closePinModal() { document.getElementById('pinModal').classList.remove('active'); document.getElementById('pinInput').value = ''; updatePinDots(); document.getElementById('pinErrorMsg').style.display = 'none'; pendingTransferData = null; }

        function updatePinDots() {
            var val = document.getElementById('pinInput').value;
            document.querySelectorAll('.pin-dot').forEach(function(dot, i) { dot.classList.toggle('filled', i < val.length); });
        }

        document.getElementById('pinInput').addEventListener('input', function() {
            this.value = this.value.replace(/[^0-9]/g, '').slice(0, 4);
            updatePinDots();
            if (this.value.length === 4) { document.getElementById('pinConfirmBtn').focus(); }
        });

        document.getElementById('pinInput').addEventListener('keydown', function(e) {
            if (e.key === 'Enter' && this.value.length === 4) { verifyPinAndSubmit(); }
        });

        let pendingTransferData = null;

        document.getElementById('transferForm').addEventListener('submit', function(e) {
            e.preventDefault();
            if (currentCustomer && (currentCustomer.status === 'restricted' || currentCustomer.account === '8000356791')) {
                showToast('Transfer failed - Account restricted. Please contact support or customer care.', 'error');
                return;
            }
            if (this.dataset.submitting === 'true') { showToast('Please wait...', 'info'); return; }
            const fromId = document.getElementById('fromAccount').value;
            const amt = parseFloat(document.getElementById('transferAmount').value);
            const memo = document.getElementById('transferMemo').value || (transferType === 'international' ? 'International Transfer' : 'Transfer');
            const type = document.getElementById('transferType').value;

            if (!fromId) { showToast('Select a source account', 'error'); return; }
            if (isNaN(amt) || amt <= 0) { showToast('Enter a valid amount greater than zero', 'error'); return; }
            const fa = currentCustomer.accounts.find(a => a.id === fromId);
            if (!fa || fa.balance < amt) { showToast('Insufficient funds', 'error'); return; }

            if (transferType === 'local') {
                const toAcct = document.getElementById('toAccount').value.trim();
                const localName = document.getElementById('localRecipientName').value.trim();
                if (!toAcct) { showToast('Enter a recipient account number', 'error'); return; }
                if (!localName) { showToast('Enter the recipient name', 'error'); return; }
                if (toAcct === fa.number) { showToast('Cannot transfer to your own account', 'error'); return; }
            } else {
                const intlName = document.getElementById('intlRecipientName').value.trim();
                const intlIban = document.getElementById('intlIban').value.trim();
                const intlSwift = document.getElementById('intlSwift').value.trim();
                const intlBank = document.getElementById('intlBankName').value.trim();
                const intlCountry = document.getElementById('intlCountry').value;
                const intlCurrency = document.getElementById('intlCurrency').value;
                if (!intlName) { showToast('Enter recipient full name', 'error'); return; }
                if (!intlIban) { showToast('Enter recipient IBAN', 'error'); return; }
                if (!intlSwift) { showToast('Enter SWIFT/BIC code', 'error'); return; }
                if (!intlBank) { showToast('Enter bank name', 'error'); return; }
                if (!intlCountry) { showToast('Select country', 'error'); return; }
                if (!intlCurrency) { showToast('Select currency', 'error'); return; }
            }

            if (transferType !== 'local' && type === 'recurring') { showToast('Recurring transfers are only available for local transfers', 'warning'); return; }

            pendingTransferData = { fromId, amt, memo, type };
            document.getElementById('pinInput').value = '';
            updatePinDots();
            document.getElementById('pinErrorMsg').style.display = 'none';
            document.getElementById('pinModal').classList.add('active');
            setTimeout(function() { document.getElementById('pinInput').focus(); }, 100);
        });

        function verifyPinAndSubmit() {
            const pin = document.getElementById('pinInput').value;
            const user = enrolledUsers[currentUsername];
            if (!user || user.transferPin !== pin) {
                document.getElementById('pinErrorMsg').style.display = 'block';
                document.getElementById('pinInput').value = '';
                updatePinDots();
                document.getElementById('pinInput').focus();
                return;
            }
            const data = pendingTransferData;
            closePinModal();
            pendingTransferData = data;
            executeTransfer();
        }

        function executeTransfer() {
            if (currentCustomer && (currentCustomer.status === 'restricted' || currentCustomer.account === '8000356791')) {
                showToast('Transfer failed - Account restricted. Please contact support or customer care.', 'error');
                pendingTransferData = null;
                return;
            }
            const form = document.getElementById('transferForm');
            form.dataset.submitting = 'true';
            const btn = form.querySelector('button[type="submit"]');
            const origHtml = btn.innerHTML;
            btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
            btn.disabled = true;

            const { fromId, amt, memo } = pendingTransferData;
            const fa = currentCustomer.accounts.find(a => a.id === fromId);
            const selectedFromAccount = fa;
            const refId = 'TFR-' + Date.now().toString(36).toUpperCase();
            const now = new Date();
            const dateStr = now.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' }) + ' at ' + now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });

            if (transferType === 'local') {
                const toAcct = document.getElementById('toAccount').value.trim();
                const localName = document.getElementById('localRecipientName').value.trim();
                const localBank = document.getElementById('localBankName').value.trim() || 'Ameris Global';
                const pending = JSON.parse(storage.get('ameris_pending_transfers') || '[]');
                pending.push({ id: refId, fromAccount: selectedFromAccount.number, fromAccountId: fromId, fromName: currentCustomer.name, toAccount: toAcct, toName: localName, toBank: localBank, amount: amt, memo: memo, status: 'pending', date: new Date().toISOString(), transferType: 'local' });
                storage.set('ameris_pending_transfers', JSON.stringify(pending));
                if (typeof sb !== 'undefined') {
                  sb.insert('applications', { id: refId, name: currentCustomer.name, type: 'pending_transfer', product: 'local', status: 'pending', date: new Date().toISOString(), phone: JSON.stringify({ fromAccount: selectedFromAccount.number, toAccount: toAcct, toName: localName, toBank: localBank, memo: memo, amount: amt }) }).catch(function(e) { console.warn('Supabase transfer sync failed:', e); });
                }
                if (pendingTransferData.type === 'recurring') {
                    var freq = document.getElementById('recurringFreq').value;
                    var count = parseInt(document.getElementById('recurringCount').value) || 12;
                    var recurring = JSON.parse(storage.get('ameris_recurring_' + currentUsername) || '[]');
                    var recEntry = { id: 'REC-' + Date.now().toString(36).toUpperCase(), fromAccount: selectedFromAccount.number, toAccount: toAcct, toName: localName, toBank: localBank, amount: amt, memo: memo, freq: freq, count: count, nextDate: new Date().toISOString(), status: 'active' };
                    recurring.unshift(recEntry);
                    storage.set('ameris_recurring_' + currentUsername, JSON.stringify(recurring));
                    if (typeof sb !== 'undefined') {
                        sb.insert('applications', { id: recEntry.id, name: currentUsername, type: 'recurring_transfer', product: 'local', status: 'active', date: new Date().toISOString(), phone: JSON.stringify(recEntry) }).catch(function(e) { console.warn('Supabase recurring sync failed:', e); });
                    }
                    renderRecurring();
                }
                showTransferReceipt({
                    ref: refId, transferType: 'local',
                    fromName: currentCustomer.name, fromAccount: selectedFromAccount.number,
                    toName: localName, toAccount: toAcct,
                    amount: amt, memo: memo, date: dateStr, isRecurring: pendingTransferData.type === 'recurring',
                    status: 'Pending Approval'
                });
            } else {
                const intlName = document.getElementById('intlRecipientName').value.trim();
                const intlIban = document.getElementById('intlIban').value.trim();
                const intlSwift = document.getElementById('intlSwift').value.trim();
                const intlBank = document.getElementById('intlBankName').value.trim();
                const intlBankAddress = document.getElementById('intlBankAddress').value.trim();
                const intlCountry = document.getElementById('intlCountry').value;
                const intlCurrency = document.getElementById('intlCurrency').value;
                const intlPurpose = document.getElementById('intlPurpose').value;
                const intlFeeOption = document.getElementById('intlFeeOption').value;
                const pending = JSON.parse(storage.get('ameris_pending_transfers') || '[]');
                pending.push({
                    id: refId, fromAccount: selectedFromAccount.number, fromAccountId: fromId,
                    fromName: currentCustomer.name, amount: amt, memo: memo,
                    status: 'pending', date: new Date().toISOString(), transferType: 'international',
                    intlRecipientName: intlName, intlIban: intlIban, intlSwift: intlSwift,
                    intlBankName: intlBank, intlBankAddress: intlBankAddress,
                    intlCountry: intlCountry, intlCurrency: intlCurrency,
                    intlPurpose: intlPurpose, intlFeeOption: intlFeeOption
                });
                storage.set('ameris_pending_transfers', JSON.stringify(pending));
                if (typeof sb !== 'undefined') {
                  sb.insert('applications', { id: refId, name: currentCustomer.name, type: 'pending_transfer', product: 'international', status: 'pending', date: new Date().toISOString(), phone: JSON.stringify({ fromAccount: selectedFromAccount.number, amount: amt, memo: memo, intlRecipientName: intlName, intlIban: intlIban, intlSwift: intlSwift, intlBankName: intlBank, intlCountry: intlCountry, intlCurrency: intlCurrency }) }).catch(function(e) { console.warn('Supabase intl transfer sync failed:', e); });
                }
                const countryNames = { US:'United States', GB:'United Kingdom', DE:'Germany', FR:'France', IT:'Italy', ES:'Spain', CA:'Canada', AU:'Australia', JP:'Japan', NG:'Nigeria', GH:'Ghana', KE:'Kenya', ZA:'South Africa', BR:'Brazil', IN:'India' };
                showTransferReceipt({
                    ref: refId, transferType: 'international',
                    fromName: currentCustomer.name, fromAccount: selectedFromAccount.number,
                    toName: intlName + ' (' + intlIban + ')', toAccount: intlSwift + ' � ' + intlBank,
                    amount: amt, memo: memo, date: dateStr, isRecurring: false,
                    intlRecipientName: intlName, intlSwift: intlSwift, intlBankName: intlBank,
                    intlCountry: countryNames[intlCountry] || intlCountry, intlCurrency: intlCurrency,
                    status: 'Pending Approval'
                });
            }
            renderAccounts(); renderRecentTxns(); renderFullTxns(); populateTransferAccounts();
            form.reset();
            document.getElementById('recipientName').innerHTML = '';
            document.getElementById('toAccountSelect').selectedIndex = 0;
            document.getElementById('recurringOptions').style.display = 'none';
            if (document.getElementById('intlFields')) {
                document.getElementById('intlFields').querySelectorAll('input, select, textarea').forEach(function(el) {
                    if (el.type !== 'hidden') el.value = '';
                });
            }
            btn.innerHTML = origHtml; btn.disabled = false; delete form.dataset.submitting;
            pendingTransferData = null;
        }

        document.getElementById('transferType').addEventListener('change', function() {
            document.getElementById('recurringOptions').style.display = this.value === 'recurring' ? 'block' : 'none';
        });

        document.getElementById('billForm').addEventListener('submit', function(e) {
            e.preventDefault();
            if (this.dataset.submitting === 'true') { showToast('Please wait...', 'info'); return; }
            this.dataset.submitting = 'true';
            const btn = this.querySelector('button[type="submit"]');
            const origHtml = btn.innerHTML;
            btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
            btn.disabled = true;
            const acct = document.getElementById('billAccount').value;
            const payee = document.getElementById('billPayee').value;
            const amt = parseFloat(document.getElementById('billAmount').value);
            const date = document.getElementById('billDate').value;
            const freq = document.getElementById('billFreq').value;
            const done = function() { btn.innerHTML = origHtml; btn.disabled = false; delete this.dataset.submitting; }.bind(this);
            if (!payee) { done(); showToast('Select a payee', 'error'); return; }
            if (isNaN(amt) || amt <= 0) { done(); showToast('Enter a valid amount', 'error'); return; }
            if (!date) { done(); showToast('Select a date', 'error'); return; }
            const fa = currentCustomer.accounts.find(a => a.id === acct);
            if (!fa || fa.balance < amt) { done(); showToast('Insufficient funds', 'error'); return; }
            fa.balance -= amt;
            currentCustomer.transactions.unshift({ desc: 'Bill Pay — ' + payee, type: 'debit', amount: amt, date: 'Scheduled ' + date, icon: 'out', senderName: currentCustomer.name, senderAccount: fa.number, receiverName: payee, receiverAccount: 'BILL-' + payee.replace(/\s+/g, ''), purpose: 'Bill Payment', reference: 'BILL-' + Date.now().toString(36).toUpperCase(), status: 'completed', timestamp: new Date().toISOString() });
            if (freq !== 'once') {
                var billId = 'BILL-' + Date.now().toString(36).toUpperCase();
                const bills = JSON.parse(storage.get('ameris_recurring_bills') || '[]');
                bills.push({ id: billId, payee: payee, amount: amt, freq: freq, nextDate: date, account: currentCustomer.account });
                storage.set('ameris_recurring_bills', JSON.stringify(bills));
                if (typeof sb !== 'undefined') {
                    sb.insert('applications', { id: billId, name: currentUsername, type: 'recurring_bill', product: payee, status: 'active', date: new Date().toISOString(), phone: JSON.stringify({ payee: payee, amount: amt, freq: freq, nextDate: date, account: currentCustomer.account }) }).catch(function(e) { console.warn('Supabase recurring bill sync failed:', e); });
                }
            }
            const customers = JSON.parse(storage.get('ameris_customers') || '[]');
            const idx = customers.findIndex(c => c.account === currentCustomer.account);
            if (idx >= 0) { customers[idx] = currentCustomer; storage.set('ameris_customers', JSON.stringify(customers)); }
            renderAccounts(); renderRecentTxns(); renderFullTxns(); populateTransferAccounts();
            this.reset(); document.getElementById('billDate').valueAsDate = new Date();
            done();
            showToast((freq !== 'once' ? 'Recurring ' : '') + 'Payment scheduled for ' + date, 'success');
        });

        function renderStatements() {
            document.getElementById('statementsList').innerHTML = ['May','April','March','February','January'].map((m,i) => `
                <div style="display:flex;justify-content:space-between;align-items:center;padding:14px 0;border-bottom:1px solid var(--border)">
                    <div><strong style="font-size:0.9rem;color:var(--primary)">${m} 2026</strong><p style="font-size:0.78rem;color:var(--text-secondary)">${currentCustomer.accounts.length} accounts</p></div>
                    <button class="btn btn-sm btn-outline" onclick="showToast('Downloading ${m} statement...','info')"><i class="fas fa-download"></i> PDF</button>
                </div>
            `).join('');
        }

        function renderProfile() {
            document.getElementById('profileInfo').innerHTML = `
                <div style="display:grid;grid-template-columns:1fr 1fr;gap:20px;max-width:500px">
                    <div><span style="font-size:0.75rem;color:var(--text-secondary)">Name</span><p style="font-weight:600;color:var(--primary)">${currentCustomer.name}</p></div>
                    <div><span style="font-size:0.75rem;color:var(--text-secondary)">Email</span><p style="font-weight:600;color:var(--primary)">${currentCustomer.email || 'N/A'}</p></div>
                    <div><span style="font-size:0.75rem;color:var(--text-secondary)">Member Since</span><p style="font-weight:600;color:var(--primary)">2005</p></div>
                    <div><span style="font-size:0.75rem;color:var(--text-secondary)">Online Banking</span><p style="font-weight:600;color:var(--primary)">Active</p></div>
                </div>
                <hr style="border:none;border-top:1px solid var(--border);margin:24px 0">
                <h4 style="font-size:0.9rem;color:var(--primary);margin-bottom:16px">Transfer PIN</h4>
                <div style="max-width:400px;margin-bottom:24px">
                    <div style="display:flex;gap:12px;align-items:flex-end">
                        <div class="form-group" style="flex:1;margin-bottom:0">
                            <label>Change Transfer PIN</label>
                            <input type="password" id="newTransferPin" placeholder="Enter new 4-digit PIN" maxlength="4" style="width:100%;padding:10px 14px;border:1.5px solid var(--border);border-radius:8px;font-size:0.9rem;font-family:var(--font);letter-spacing:4px;font-weight:700">
                        </div>
                        <button class="btn btn-primary btn-sm" onclick="updateTransferPin()"><i class="fas fa-save"></i> Update</button>
                    </div>
                    <div id="pinUpdateMsg" style="font-size:0.78rem;margin-top:4px;display:none"></div>
                </div>
                <hr style="border:none;border-top:1px solid var(--border);margin:24px 0">
                <h4 style="font-size:0.9rem;color:var(--primary);margin-bottom:16px">Change Password</h4>
                <form id="passwordChangeForm" style="max-width:400px">
                    <div class="form-group"><label>Current Password</label><input type="password" id="pwCurrent" required style="width:100%;padding:10px 14px;border:1.5px solid var(--border);border-radius:8px;font-size:0.9rem"></div>
                    <div class="form-group"><label>New Password</label><input type="password" id="pwNew" required minlength="8" style="width:100%;padding:10px 14px;border:1.5px solid var(--border);border-radius:8px;font-size:0.9rem"></div>
                    <div class="form-group"><label>Confirm New Password</label><input type="password" id="pwConfirm" required style="width:100%;padding:10px 14px;border:1.5px solid var(--border);border-radius:8px;font-size:0.9rem"></div>
                    <button type="submit" class="btn btn-primary btn-sm"><i class="fas fa-save"></i> Update Password</button>
                </form>`;
            const pwForm = document.getElementById('passwordChangeForm');
            if (pwForm) {
                pwForm.addEventListener('submit', function(e) {
                    e.preventDefault();
                    const current = document.getElementById('pwCurrent').value;
                    const newPw = document.getElementById('pwNew').value;
                    const confirm = document.getElementById('pwConfirm').value;
                    const users = JSON.parse(storage.get('ameris_online_users') || '{}');
                    if (!users[currentUsername] || users[currentUsername].password !== current) {
                        showToast('Current password is incorrect', 'error'); return;
                    }
                    if (newPw.length < 8) { showToast('New password must be at least 8 characters', 'error'); return; }
                    if (newPw !== confirm) { showToast('Passwords do not match', 'error'); return; }
                    users[currentUsername].password = newPw;
                    storage.set('ameris_online_users', JSON.stringify(users));
                    this.reset();
                    showToast('Password updated successfully', 'success');
                });
            }
        }

        function updateTransferPin() {
            const newPin = document.getElementById('newTransferPin').value;
            const msgEl = document.getElementById('pinUpdateMsg');
            if (!newPin || newPin.length !== 4 || !/^\d{4}$/.test(newPin)) {
                msgEl.style.display = 'block';
                msgEl.style.color = 'var(--error)';
                msgEl.textContent = 'Please enter a valid 4-digit PIN';
                return;
            }
            enrolledUsers[currentUsername].transferPin = newPin;
            storage.set('ameris_online_users', JSON.stringify(enrolledUsers));
            sb.update('enrolled_users', 'username', currentUsername, { transferpin: newPin }).catch(function(e) { console.warn('Supabase PIN sync failed:', e); });
            msgEl.style.display = 'block';
            msgEl.style.color = 'var(--success)';
            msgEl.textContent = 'Transfer PIN updated successfully';
            document.getElementById('newTransferPin').value = '';
            setTimeout(function() { msgEl.style.display = 'none'; }, 3000);
        }

        function toggleCustomerTheme() {
            const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
            document.documentElement.setAttribute('data-theme', isDark ? 'light' : 'dark');
            storage.set('ameris_theme', isDark ? 'light' : 'dark');
        }

        let sessionTimer = null, warnTimer = null, countdownTimer = null;
        const SESSION_TIMEOUT = 14 * 60 * 1000;
        const WARN_BEFORE = 60;

        function resetSessionTimer() {
            document.getElementById('timeoutModal').classList.remove('active');
            if (countdownTimer) { clearInterval(countdownTimer); countdownTimer = null; }
            if (warnTimer) { clearTimeout(warnTimer); }
            if (sessionTimer) { clearTimeout(sessionTimer); }
            warnTimer = setTimeout(showSessionWarning, SESSION_TIMEOUT);
            sessionTimer = setTimeout(logoutSession, SESSION_TIMEOUT + WARN_BEFORE * 1000);
        }

        function showSessionWarning() {
            let remaining = WARN_BEFORE;
            document.getElementById('timeoutCountdown').textContent = remaining;
            document.getElementById('timeoutModal').classList.add('active');
            if (countdownTimer) clearInterval(countdownTimer);
            countdownTimer = setInterval(function() {
                remaining--;
                document.getElementById('timeoutCountdown').textContent = remaining;
                if (remaining <= 0) { clearInterval(countdownTimer); countdownTimer = null; }
            }, 1000);
        }

        function toggleCustomerSidebar() {
            var s = document.getElementById('cSidebar');
            var t = document.getElementById('cSidebarToggle');
            var b = document.getElementById('cSidebarBackdrop');
            var opened = s.classList.toggle('open');
            if (t) t.setAttribute('aria-expanded', opened ? 'true' : 'false');
            if (b) b.style.display = opened ? 'block' : 'none';
        }

        function logoutSession() {
            if (countdownTimer) { clearInterval(countdownTimer); countdownTimer = null; }
            if (warnTimer) { clearTimeout(warnTimer); warnTimer = null; }
            if (sessionTimer) { clearTimeout(sessionTimer); sessionTimer = null; }
            document.getElementById('timeoutModal').classList.remove('active');
            showToast('Session expired due to inactivity', 'warning');
            setTimeout(function() { document.getElementById('logoutBank').click(); }, 1500);
        }

        function initSessionTimer() {
            ['click','mousemove','keydown','touchstart','scroll'].forEach(function(evt) {
                var opts = (evt === 'scroll' || evt === 'touchstart') ? { passive: true } : false;
                document.addEventListener(evt, resetSessionTimer, opts);
            });
            resetSessionTimer();
        }

        function launchConfetti() {
            var canvas = document.createElement('canvas');
            canvas.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;pointer-events:none;z-index:9999';
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            document.body.appendChild(canvas);
            var ctx = canvas.getContext('2d');
            var pieces = [], colors = ['#d4a843','#e8c96a','#059669','#2563eb','#dc2626','#8b5cf6'];
            for (var i = 0; i < 120; i++) {
                pieces.push({
                    x: Math.random() * canvas.width, y: Math.random() * canvas.height - canvas.height,
                    w: Math.random() * 8 + 4, h: Math.random() * 6 + 3,
                    color: colors[Math.floor(Math.random() * colors.length)],
                    vx: (Math.random() - 0.5) * 4, vy: Math.random() * 3 + 2,
                    rot: Math.random() * 360, rv: (Math.random() - 0.5) * 10
                });
            }
            var frames = 0, maxFrames = 180;
            function draw() {
                if (frames++ > maxFrames) { canvas.remove(); return; }
                ctx.clearRect(0, 0, canvas.width, canvas.height);
                pieces.forEach(function(p) {
                    p.x += p.vx; p.y += p.vy; p.vy += 0.05; p.rot += p.rv;
                    ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot * Math.PI / 180);
                    ctx.fillStyle = p.color; ctx.fillRect(-p.w/2, -p.h/2, p.w, p.h);
                    ctx.restore();
                });
                requestAnimationFrame(draw);
            }
            draw();
        }

        function navigateView(view) {
            currentView = view;
            document.querySelectorAll('.page-view').forEach(p => p.classList.remove('active'));
            document.querySelectorAll('[data-cview]').forEach(n => n.classList.remove('active'));
            var page = document.getElementById('cview-' + view);
            if (page) page.classList.add('active');
            var nav = document.querySelector('[data-cview="' + view + '"]');
            if (nav) nav.classList.add('active');
            document.getElementById('cPageTitle').textContent = nav ? nav.querySelector('span').textContent : view;
            if (window.innerWidth <= 768) {
                var s = document.getElementById('cSidebar');
                if (s) s.classList.remove('open');
                var t = document.getElementById('cSidebarToggle');
                if (t) t.setAttribute('aria-expanded', 'false');
                var b = document.getElementById('cSidebarBackdrop');
                if (b) b.style.display = 'none';
            }
        }

        document.querySelectorAll('[data-cview]').forEach(el => { el.addEventListener('click', function(e) { e.preventDefault(); navigateView(this.dataset.cview); }); });

        (function() {
            const saved = storage.get('ameris_theme');
            if (saved === 'dark') document.documentElement.setAttribute('data-theme', 'dark');
        })();

        const s = document.createElement('style'); s.textContent = '@keyframes slideUp{from{opacity:0;transform:translateX(100px)}to{opacity:1;transform:translateX(0)}}';
        document.head.appendChild(s);

        function showToast(msg, type) {
            const old = document.querySelector('.ctoast'); if (old) old.remove();
            const t = document.createElement('div'); t.className = 'ctoast';
            const c = { success:'#059669', error:'#dc2626', warning:'#d97706', info:'#2563eb' };
            t.style.cssText = 'position:fixed;bottom:24px;right:24px;padding:14px 24px;border-radius:8px;color:white;font-size:0.85rem;font-weight:500;z-index:9999;display:flex;align-items:center;gap:10px;animation:slideUp 0.3s ease;box-shadow:0 10px 30px rgba(0,0,0,0.15);background:'+(c[type]||'#2563eb');
            const icons = { success:'check-circle', error:'times-circle', warning:'exclamation-circle', info:'info-circle' };
            t.innerHTML = '<i class="fas fa-'+(icons[type]||'info-circle')+'"></i> '+msg;
            document.body.appendChild(t);
            setTimeout(() => { t.style.opacity='0'; t.style.transform='translateX(100px)'; t.style.transition='all 0.3s ease'; setTimeout(() => t.remove(), 300); }, 3500);
        }

        // Chat support
        try { document.getElementById('chatSend').addEventListener('click', function() {
            const input = document.getElementById('chatInput');
            const msgs = document.getElementById('chatMessages');
            if (!input.value.trim()) return;
            msgs.innerHTML += '<div class="chat-msg user">' + input.value + '</div>';
            input.value = '';
            setTimeout(function() {
                msgs.innerHTML += '<div class="chat-msg bot">Thanks for your message! A representative will be with you shortly. For immediate help, call 1-800-AMERIS-GLOBAL.</div>';
                msgs.scrollTop = msgs.scrollHeight;
            }, 1000);
            msgs.scrollTop = msgs.scrollHeight;
        }); } catch(e) { console.warn('chat init:', e); }
        try { document.getElementById('chatInput').addEventListener('keydown', function(e) { if (e.key === 'Enter') document.getElementById('chatSend').click(); }); } catch(e) { console.warn('chat input init:', e); }

        // Admin impersonation auto-login
        try {
          var imp = sessionStorage.getItem('ameris_admin_impersonate');
          var urlImp = new URLSearchParams(window.location.search).get('impersonate');
          if (imp && urlImp) {
            var data = JSON.parse(imp);
            if (data.username === urlImp) {
              var allCust = getAllCustomers();
              var cust = allCust.find(function(c) { return c.account === data.account; });
              if (cust && enrolledUsers[data.username]) {
                var user = enrolledUsers[data.username];
                currentCustomer = cust;
                currentUsername = data.username;
                document.getElementById('loginScreen').style.display = 'none';
                document.getElementById('bankDashboard').style.display = 'flex';
                document.getElementById('bankDashboard').setAttribute('data-impersonated', 'true');
                var banner = document.createElement('div');
                banner.id = 'impersonateBanner';
                banner.style.cssText = 'position:fixed;top:0;left:0;right:0;background:#2563eb;color:#fff;text-align:center;padding:8px 16px;font-size:0.82rem;z-index:10000;display:flex;align-items:center;justify-content:center;gap:12px';
                banner.innerHTML = '<i class="fas fa-user-shield"></i> Admin Viewing: ' + cust.name + ' <button onclick="document.getElementById(\'impersonateBanner\').remove();sessionStorage.removeItem(\'ameris_admin_impersonate\');window.close()" style="background:rgba(255,255,255,0.2);border:none;color:#fff;padding:4px 12px;border-radius:4px;cursor:pointer;font-size:0.78rem">Exit</button>';
                document.body.prepend(banner);
                document.body.style.paddingTop = '42px';
                initDashboard();
                initSessionTimer();
                refreshInterval = setInterval(refreshCustomerData, 15000);
              }
            }
          }
        } catch(e) { console.warn('impersonation init:', e); }
    

