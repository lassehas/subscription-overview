class SubscriptionManager {
    constructor() {
        this.subscriptions = this.loadSubscriptions();
        this.editingId = null;
        this.initializeEventListeners();
        this.updateDisplay();
    }

    initializeEventListeners() {
        const form = document.getElementById('subscriptionForm');
        const searchInput = document.getElementById('searchInput');
        const categoryFilter = document.getElementById('categoryFilter');
        const sortBy = document.getElementById('sortBy');
        const cancelEdit = document.getElementById('cancelEdit');
        const confirmDelete = document.getElementById('confirmDelete');
        const cancelDelete = document.getElementById('cancelDelete');
        const confirmModal = document.getElementById('confirmModal');
        const addSubscriptionFab = document.getElementById('addSubscriptionFab');
        const addSubscriptionModal = document.getElementById('addSubscriptionModal');
        const closeFormModal = document.getElementById('closeFormModal');

        form.addEventListener('submit', (e) => this.handleSubmit(e));
        searchInput.addEventListener('input', () => this.updateDisplay());
        categoryFilter.addEventListener('change', () => this.updateDisplay());
        sortBy.addEventListener('change', () => this.updateDisplay());
        cancelEdit.addEventListener('click', () => this.cancelEdit());
        confirmDelete.addEventListener('click', () => this.confirmDelete());
        cancelDelete.addEventListener('click', () => this.closeModal());
        addSubscriptionFab.addEventListener('click', () => this.openFormModal());
        closeFormModal.addEventListener('click', () => this.closeFormModal());
        
        confirmModal.addEventListener('click', (e) => {
            if (e.target === confirmModal) this.closeModal();
        });

        addSubscriptionModal.addEventListener('click', (e) => {
            if (e.target === addSubscriptionModal) this.closeFormModal();
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.closeModal();
                this.closeFormModal();
            }
        });
    }

    loadSubscriptions() {
        const stored = localStorage.getItem('subscriptions');
        return stored ? JSON.parse(stored) : [];
    }

    saveSubscriptions() {
        localStorage.setItem('subscriptions', JSON.stringify(this.subscriptions));
    }

    generateId() {
        return Date.now().toString(36) + Math.random().toString(36).substr(2);
    }

    validateForm(formData) {
        const errors = {};

        if (!formData.name.trim()) {
            errors.name = 'Subscription name is required';
        }

        if (!formData.cost || formData.cost <= 0) {
            errors.cost = 'Please enter a valid cost greater than 0';
        }

        return errors;
    }

    displayErrors(errors) {
        const errorFields = ['nameError', 'costError'];
        
        errorFields.forEach(field => {
            const element = document.getElementById(field);
            if (element) element.textContent = '';
        });

        Object.keys(errors).forEach(field => {
            const errorElement = document.getElementById(field + 'Error');
            if (errorElement) {
                errorElement.textContent = errors[field];
            }
        });
    }

    handleSubmit(e) {
        e.preventDefault();
        
        const formData = new FormData(e.target);
        const subscription = {
            name: formData.get('name'),
            cost: parseFloat(formData.get('cost')),
            category: formData.get('category') || 'Other',
            billingCycle: formData.get('billingCycle') || 'monthly',
            startDate: formData.get('startDate') || new Date().toISOString().split('T')[0],
            notes: formData.get('notes') || ''
        };

        const errors = this.validateForm(subscription);
        
        if (Object.keys(errors).length > 0) {
            this.displayErrors(errors);
            return;
        }

        this.displayErrors({});

        if (subscription.billingCycle === 'yearly') {
            subscription.monthlyCost = subscription.cost / 12;
        } else {
            subscription.monthlyCost = subscription.cost;
        }

        if (this.editingId) {
            this.updateSubscription(this.editingId, subscription);
        } else {
            subscription.id = this.generateId();
            subscription.dateAdded = new Date().toISOString();
            this.addSubscription(subscription);
        }

        e.target.reset();
        this.cancelEdit();
        this.closeFormModal();
        this.updateDisplay();
    }

    addSubscription(subscription) {
        this.subscriptions.push(subscription);
        this.saveSubscriptions();
    }

    updateSubscription(id, updatedData) {
        const index = this.subscriptions.findIndex(sub => sub.id === id);
        if (index !== -1) {
            this.subscriptions[index] = { ...this.subscriptions[index], ...updatedData };
            this.saveSubscriptions();
        }
    }

    deleteSubscription(id) {
        this.subscriptions = this.subscriptions.filter(sub => sub.id !== id);
        this.saveSubscriptions();
        this.updateDisplay();
    }

    editSubscription(id) {
        const subscription = this.subscriptions.find(sub => sub.id === id);
        if (!subscription) return;

        this.editingId = id;
        
        const form = document.getElementById('subscriptionForm');
        const submitButton = form.querySelector('button[type="submit"]');
        const cancelButton = document.getElementById('cancelEdit');

        document.getElementById('subscriptionName').value = subscription.name;
        document.getElementById('monthlyCost').value = subscription.billingCycle === 'yearly' ? subscription.cost : subscription.monthlyCost;
        document.getElementById('category').value = subscription.category;
        document.getElementById('billingCycle').value = subscription.billingCycle;
        document.getElementById('startDate').value = subscription.startDate;
        document.getElementById('notes').value = subscription.notes;

        submitButton.textContent = 'Update Subscription';
        cancelButton.style.display = 'inline-flex';
        
        const modalTitle = document.getElementById('modalTitle');
        modalTitle.textContent = 'Edit Subscription';
        
        this.openFormModal();
    }

    cancelEdit() {
        this.editingId = null;
        const form = document.getElementById('subscriptionForm');
        const submitButton = form.querySelector('button[type="submit"]');
        const cancelButton = document.getElementById('cancelEdit');
        const modalTitle = document.getElementById('modalTitle');

        form.reset();
        submitButton.textContent = 'Add Subscription';
        cancelButton.style.display = 'none';
        modalTitle.textContent = 'Add New Subscription';
        this.displayErrors({});
        this.closeFormModal();
    }

    openFormModal() {
        const modal = document.getElementById('addSubscriptionModal');
        modal.classList.add('show');
        
        const firstInput = document.getElementById('subscriptionName');
        setTimeout(() => firstInput.focus(), 100);
    }

    closeFormModal() {
        const modal = document.getElementById('addSubscriptionModal');
        modal.classList.remove('show');
        
        if (this.editingId) {
            this.cancelEdit();
        }
    }

    showDeleteModal(id) {
        this.deleteId = id;
        const modal = document.getElementById('confirmModal');
        modal.classList.add('show');
    }

    confirmDelete() {
        if (this.deleteId) {
            this.deleteSubscription(this.deleteId);
            this.deleteId = null;
        }
        this.closeModal();
    }

    closeModal() {
        const modal = document.getElementById('confirmModal');
        modal.classList.remove('show');
        this.deleteId = null;
    }

    filterAndSortSubscriptions() {
        const searchTerm = document.getElementById('searchInput').value.toLowerCase();
        const categoryFilter = document.getElementById('categoryFilter').value;
        const sortBy = document.getElementById('sortBy').value;

        let filtered = this.subscriptions.filter(sub => {
            const matchesSearch = sub.name.toLowerCase().includes(searchTerm) ||
                                sub.category.toLowerCase().includes(searchTerm);
            const matchesCategory = !categoryFilter || sub.category === categoryFilter;
            
            return matchesSearch && matchesCategory;
        });

        filtered.sort((a, b) => {
            switch (sortBy) {
                case 'name':
                    return a.name.localeCompare(b.name);
                case 'cost-desc':
                    return b.monthlyCost - a.monthlyCost;
                case 'cost-asc':
                    return a.monthlyCost - b.monthlyCost;
                case 'category':
                    return a.category.localeCompare(b.category);
                default:
                    return 0;
            }
        });

        return filtered;
    }

    formatCurrency(amount) {
        return new Intl.NumberFormat('da-DK', {
            style: 'currency',
            currency: 'DKK'
        }).format(amount);
    }

    calculateNextBillingDate(startDate, billingCycle) {
        const start = new Date(startDate);
        const today = new Date();
        
        if (billingCycle === 'yearly') {
            const nextBilling = new Date(start);
            nextBilling.setFullYear(today.getFullYear());
            if (nextBilling < today) {
                nextBilling.setFullYear(today.getFullYear() + 1);
            }
            return nextBilling.toLocaleDateString();
        } else {
            const nextBilling = new Date(start);
            nextBilling.setMonth(today.getMonth());
            if (nextBilling < today) {
                nextBilling.setMonth(today.getMonth() + 1);
            }
            return nextBilling.toLocaleDateString();
        }
    }

    renderSubscriptionItem(subscription) {
        const nextBilling = this.calculateNextBillingDate(subscription.startDate, subscription.billingCycle);
        
        return `
            <div class="subscription-item">
                <div class="subscription-info">
                    <div class="subscription-name">${subscription.name}</div>
                    <div class="subscription-details">
                        <span class="subscription-category">${subscription.category}</span>
                        <span class="subscription-date">Next: ${nextBilling}</span>
                    </div>
                    ${subscription.notes ? `<div class="subscription-notes">${subscription.notes}</div>` : ''}
                </div>
                <div class="subscription-cost">${this.formatCurrency(subscription.monthlyCost)}/mo</div>
                <div class="subscription-actions">
                    <button class="btn btn-secondary btn-small" onclick="app.editSubscription('${subscription.id}')">
                        Edit
                    </button>
                    <button class="btn btn-danger btn-small" onclick="app.showDeleteModal('${subscription.id}')">
                        Delete
                    </button>
                </div>
            </div>
        `;
    }

    renderCategoryBreakdown() {
        const categoryTotals = {};
        
        this.subscriptions.forEach(sub => {
            const category = sub.category || 'Other';
            categoryTotals[category] = (categoryTotals[category] || 0) + sub.monthlyCost;
        });

        const sortedCategories = Object.entries(categoryTotals)
            .sort(([,a], [,b]) => b - a);

        if (sortedCategories.length === 0) {
            return '<p class="empty-state">No subscriptions to show breakdown.</p>';
        }

        return sortedCategories.map(([category, total]) => `
            <div class="category-item">
                <span class="category-name">${category}</span>
                <span class="category-cost">${this.formatCurrency(total)}</span>
            </div>
        `).join('');
    }

    updateDisplay() {
        const filteredSubscriptions = this.filterAndSortSubscriptions();
        const subscriptionsList = document.getElementById('subscriptionsList');
        
        if (filteredSubscriptions.length === 0) {
            const searchTerm = document.getElementById('searchInput').value;
            const categoryFilter = document.getElementById('categoryFilter').value;
            
            if (searchTerm || categoryFilter) {
                subscriptionsList.innerHTML = '<div class="empty-state"><p>No subscriptions match your filters.</p></div>';
            } else {
                subscriptionsList.innerHTML = '<div class="empty-state"><p>No subscriptions yet. Add your first subscription above!</p></div>';
            }
        } else {
            subscriptionsList.innerHTML = filteredSubscriptions
                .map(sub => this.renderSubscriptionItem(sub))
                .join('');
        }

        this.updateSummary();
    }

    updateSummary() {
        const totalCost = this.subscriptions.reduce((sum, sub) => sum + sub.monthlyCost, 0);
        const totalCount = this.subscriptions.length;
        const averageCost = totalCount > 0 ? totalCost / totalCount : 0;
        const yearlyTotal = totalCost * 12;

        document.getElementById('totalAmount').textContent = this.formatCurrency(totalCost);
        document.getElementById('totalCount').textContent = totalCount;
        document.getElementById('averageCost').textContent = this.formatCurrency(averageCost);
        document.getElementById('yearlyTotal').textContent = this.formatCurrency(yearlyTotal);

        const categoryBreakdown = document.getElementById('categoryBreakdown');
        categoryBreakdown.innerHTML = this.renderCategoryBreakdown();
    }
}

const app = new SubscriptionManager();

window.addEventListener('load', () => {
    document.getElementById('startDate').value = new Date().toISOString().split('T')[0];
});

window.addEventListener('beforeunload', () => {
    app.saveSubscriptions();
});