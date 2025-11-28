import AppLayout from '../../Layouts/AppLayout';
import { Head, useForm } from '@inertiajs/react';
import { useState } from 'react';
import { toast } from 'react-toastify';

export default function Card({ students, pagination }) {
    const [openAdd, setOpenAdd] = useState(false);
    const [currentPage, setCurrentPage] = useState(pagination?.current_page || 1);
    const totalPages = pagination?.last_page || 1;

    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        email: '',
        phone: '',
        dob: '',
        gender: '',
        department: '',
        proficiency: '',
        destination: '',
        address: '',
        sscGpa: '',
        hscGpa: '',
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post('/card', {
            onSuccess: () => {
                toast.success('Card created successfully!');
                reset();
                setOpenAdd(false);
            },
            onError: () => {
                toast.error('Failed to create card');
            },
        });
    };

    const handlePageChange = (page) => {
        if (page >= 1 && page <= totalPages) {
            setCurrentPage(page);
            window.location.href = `/card?page=${page}`;
        }
    };

    return (
        <AppLayout>
            <Head title="Card" />

            <div className="p-5 space-y-5">
                <div className="flex flex-wrap md:flex-nowrap md:items-center md:justify-between gap-4 bg-secondary w-full mb-5 shadow-md">
                    <button className="bg-primary w-full lg:w-fit text-white px-4 h-10 font-bold text-base">
                        Card
                    </button>
                    <button
                        onClick={() => setOpenAdd(true)}
                        className="w-full lg:w-fit items-center gap-1 font-bold text-white bg-primary px-3 h-10 text-base cursor-pointer"
                    >
                        Create Card
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {students?.map((data, i) => (
                        <div
                            key={i}
                            className="bg-base-200 shadow-box hover:scale-102 transition-transform duration-300 flex flex-col justify-between rounded-lg overflow-hidden"
                        >
                            <div className="p-5 flex gap-4">
                                <div className="w-40 overflow-hidden rounded-lg">
                                    <img
                                        src={data?.image || 'https://randomuser.me/api/portraits/men/11.jpg'}
                                        alt={data?.name}
                                        className="h-52 w-full object-cover"
                                    />
                                </div>

                                <div className="flex-1 pl-4">
                                    <ul className="text-primary-content text-left space-y-1">
                                        <li>
                                            <span className="font-bold">Name:</span>{' '}
                                            <span className="font-normal">{data?.name}</span>
                                        </li>
                                        <li>
                                            <span className="font-bold">Email:</span>{' '}
                                            <span className="font-normal">{data?.email}</span>
                                        </li>
                                        <li>
                                            <span className="font-bold">Phone:</span>{' '}
                                            <span className="font-normal">{data?.phone}</span>
                                        </li>
                                        <li>
                                            <span className="font-bold">DOB:</span>{' '}
                                            <span className="font-normal">{data?.dob}</span>
                                        </li>
                                        <li>
                                            <span className="font-bold">Gender:</span>{' '}
                                            <span className="font-normal">{data?.gender}</span>
                                        </li>
                                        <li>
                                            <span className="font-bold">Department:</span>{' '}
                                            <span className="font-normal">{data?.department}</span>
                                        </li>
                                        <li>
                                            <span className="font-bold">Proficiency:</span>{' '}
                                            <span className="font-normal">{data?.proficiency}</span>
                                        </li>
                                        <li>
                                            <span className="font-bold">Destination:</span>{' '}
                                            <span className="font-normal">{data?.destination}</span>
                                        </li>
                                    </ul>
                                </div>
                            </div>

                            <div className="flex gap-2 mx-5 mt-5">
                                <div className="flex-1 h-1 bg-primary/50"></div>
                                <div className="flex-1 h-1 bg-primary/65"></div>
                                <div className="flex-1 h-1 bg-primary/80"></div>
                                <div className="flex-1 h-1 bg-primary"></div>
                            </div>

                            <div className="flex p-5 gap-5 text-center">
                                <div className="w-1/2">
                                    <p className="font-bold text-primary-content">
                                        Address: <span className="font-normal">{data?.address}</span>
                                    </p>
                                </div>

                                <div className="w-1/2 border-l border-border-color space-y-1">
                                    <p className="font-semibold text-primary-content">
                                        GPA of SSC: <span>{data?.sscGpa}</span>
                                    </p>
                                    <p className="font-semibold text-primary-content">
                                        GPA of HSC: <span>{data?.hscGpa}</span>
                                    </p>
                                </div>
                            </div>

                            <div className="flex gap-2 p-5">
                                <button className="w-full bg-primary hover:bg-primary-hover text-secondary-content cursor-pointer font-semibold py-2 rounded transition-colors">
                                    View
                                </button>
                                <button className="w-full bg-primary-light text-primary font-semibold cursor-pointer py-2 rounded transition-colors">
                                    Login
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Pagination */}
                <div className="flex justify-center items-center gap-2 mt-6 flex-wrap">
                    <button
                        onClick={() => handlePageChange(currentPage - 1)}
                        disabled={currentPage === 1}
                        className="px-3 py-1 border border-accent bg-base-200 cursor-pointer hover:bg-primary hover:text-neutral-content rounded disabled:opacity-50"
                    >
                        Prev
                    </button>
                    {[...Array(totalPages)].map((_, index) => {
                        const page = index + 1;
                        return (
                            <button
                                key={page}
                                onClick={() => handlePageChange(page)}
                                className={`px-3 py-1 border bg-base-200 hover:bg-secondary cursor-pointer border-accent ${
                                    page === currentPage ? 'bg-primary text-neutral-content' : ''
                                }`}
                            >
                                {page}
                            </button>
                        );
                    })}
                    <button
                        onClick={() => handlePageChange(currentPage + 1)}
                        disabled={currentPage === totalPages}
                        className="px-3 py-1 border border-accent bg-base-200 hover:bg-primary hover:text-neutral-content cursor-pointer disabled:opacity-50"
                    >
                        Next
                    </button>
                </div>
            </div>

            {/* Add Modal */}
            {openAdd && (
                <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
                    <div className="bg-base-200 rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-xl font-semibold">Create Card</h2>
                            <button
                                onClick={() => setOpenAdd(false)}
                                className="text-2xl hover:text-error"
                            >
                                ×
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1">
                                        Name <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        value={data.name}
                                        onChange={(e) => setData('name', e.target.value)}
                                        className="w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-primary"
                                        required
                                    />
                                    {errors.name && (
                                        <p className="text-red-500 text-sm mt-1">{errors.name}</p>
                                    )}
                                </div>

                                <div>
                                    <label className="block text-sm font-medium mb-1">
                                        Email <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="email"
                                        value={data.email}
                                        onChange={(e) => setData('email', e.target.value)}
                                        className="w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-primary"
                                        required
                                    />
                                    {errors.email && (
                                        <p className="text-red-500 text-sm mt-1">{errors.email}</p>
                                    )}
                                </div>

                                <div>
                                    <label className="block text-sm font-medium mb-1">
                                        Phone <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        value={data.phone}
                                        onChange={(e) => setData('phone', e.target.value)}
                                        className="w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-primary"
                                        required
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium mb-1">
                                        Date of Birth
                                    </label>
                                    <input
                                        type="date"
                                        value={data.dob}
                                        onChange={(e) => setData('dob', e.target.value)}
                                        className="w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-primary"
                                    />
                                </div>
                            </div>

                            <div className="flex justify-end gap-3 mt-6">
                                <button
                                    type="button"
                                    onClick={() => setOpenAdd(false)}
                                    className="px-4 py-2 border rounded-md hover:bg-gray-100"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="px-4 py-2 bg-primary text-white rounded-md hover:bg-primary-hover disabled:opacity-50"
                                >
                                    {processing ? 'Creating...' : 'Create Card'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </AppLayout>
    );
}
